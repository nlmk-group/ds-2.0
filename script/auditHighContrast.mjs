import { chromium } from '@playwright/test';
import { execFileSync } from 'node:child_process';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { dirname, resolve } from 'node:path';

import { dependentColor } from '../.storybook/paletteDependencies.ts';
import { brandColors } from '../src/components/_storybook/ColorPalette/brandColors.ts';
import { composite, contrastRatio } from '../src/components/_storybook/ColorPalette/contrast.ts';
import {
  highContrastVariables,
  tokenContrastTarget
} from '../src/components/_storybook/ColorPalette/highContrastPalette.ts';

const require = createRequire(import.meta.url);
const baseURL = process.env.STORYBOOK_URL ?? 'http://127.0.0.1:6007';
const output = resolve(process.env.WCAG_REPORT ?? '../design/mobile-kit/storybook-preview/wcag-high-contrast.json');
const index = await (await fetch(`${baseURL}/index.json`)).json();
const allStories = Object.values(index.entries).filter(
  entry => entry.type === 'story' && /^(Components|Table)\//.test(entry.title)
);
const selectedId = process.argv.find(value => value.startsWith('--id='))?.slice(5);
const stories = selectedId
  ? allStories.filter(story => story.id === selectedId)
  : process.argv.includes('--primary')
    ? [
        ...new Map(
          allStories.map(story => [story.title, allStories.find(entry => entry.title === story.title)])
        ).values()
      ]
    : allStories;
const report = {
  revision: execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim(),
  generatedAt: new Date().toISOString(),
  scope:
    'HC-6.3 / WCAG 2.2: token shades by role; axe text contrast in initial story states for the accent palette, light and dark. Pass applies only to evaluated text, not full WCAG compliance.',
  selection:
    selectedId ?? (process.argv.includes('--primary') ? 'first story of every component group' : 'all stories'),
  brandAnchors: brandColors,
  shades: [],
  scenarios: [],
  notChecked: [
    'Low-contrast mode is intentionally unchanged; not certified by this report.',
    'Automated color checks do not certify full WCAG conformance.',
    'All popup, hover, pressed, drag, expanded and offscreen/virtualized states require separate interaction coverage.',
    'Complex backgrounds, images/gradients, pseudo-elements, shadows, and disabled controls require manual review.',
    'Focus appearance, color-only meaning, non-text boundaries and keyboard operation require manual review beyond axe color-contrast.'
  ]
};
for (const dark of [false, true]) {
  const css = await readFile(`public/css/tokens/${dark ? 'dark' : 'light'}-tokens.css`, 'utf8');
  const variables = highContrastVariables(css, dark);
  const background = dark ? '#1C2633' : '#FFFFFF';
  for (const [token, value] of Object.entries(variables)) {
    const onColor = dependentColor('#FFFFFF', composite(value, background));
    const ratio = contrastRatio(value, background);
    report.shades.push({
      theme: dark ? 'dark' : 'light',
      token,
      value,
      referenceBackground: background,
      roleMinimum: tokenContrastTarget(token),
      roleStatus:
        tokenContrastTarget(token) === null
          ? 'surface-or-anchor'
          : ratio >= tokenContrastTarget(token)
            ? 'pass'
            : 'issue',
      referenceContrast: ratio,
      normalTextAllowedOnReference: ratio >= 4.5,
      largeTextOrMeaningfulIconAllowedOnReference: ratio >= 3,
      onColor,
      onColorContrast: contrastRatio(onColor, composite(value, background))
    });
  }
}

await mkdir(dirname(output), { recursive: true });
const browser = await chromium.launch({ headless: true, channel: 'chrome' });
const palettes = ['high'];
const queue = stories.flatMap(story =>
  palettes.flatMap(palette => [false, true].map(dark => ({ story, palette, dark })))
);
let cursor = 0;
try {
  await Promise.all(
    Array.from({ length: 1 }, async () => {
      const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
      while (cursor < queue.length && browser.isConnected()) {
        const { story, palette, dark } = queue[cursor++];
        const result = {
          id: story.id,
          component: story.title,
          palette: palette === 'high' ? 'accent' : 'workshop',
          theme: dark ? 'dark' : 'light',
          status: 'unknown'
        };
        const errors = [];
        const onError = error => errors.push(error.message);
        page.on('pageerror', onError);
        try {
          await page.emulateMedia({ colorScheme: dark ? 'dark' : 'light' });
          const storyURL = new URL('/iframe.html', baseURL);
          storyURL.searchParams.set('id', story.id);
          storyURL.searchParams.set('viewMode', 'story');
          storyURL.searchParams.set('globals', `colorPalette:${palette}`);
          await page.goto(storyURL.toString(), { waitUntil: 'domcontentloaded', timeout: 45000 });
          await page.waitForFunction(
            () =>
              document.body.classList.contains('sb-show-main') ||
              document.body.classList.contains('sb-show-errordisplay'),
            undefined,
            { timeout: 45000 }
          );
          if (palette === 'high') {
            await page.waitForFunction(
              () => document.documentElement.style.getPropertyValue('--brand-sapphire-10') !== '',
              { timeout: 15000 }
            );
          }
          const fonts = await page.evaluate(async () => {
            const results = [];
            for (const weight of ['400', '500', '700']) {
              const faces = await document.fonts.load(`${weight} 16px "PT Root UI"`, 'Проверка кириллицы');
              results.push({
                weight,
                matchingFaces: faces.length,
                loaded: faces.length > 0 && faces.every(face => face.status === 'loaded')
              });
            }
            await new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done)));
            return results;
          });
          await page.waitForFunction(() => !window.axe || !window.axe._running, undefined, { timeout: 30000 });
          await page.addScriptTag({ path: require.resolve('axe-core/axe.min.js') });
          const audit = await page.evaluate(async () => {
            const results = await window.axe.run(document.body, {
              runOnly: { type: 'rule', values: ['color-contrast'] }
            });
            const clean = item => ({
              id: item.id,
              impact: item.impact,
              nodes: item.nodes.map(node => ({
                target: node.target,
                html: node.html,
                summary: node.failureSummary,
                data: [...node.any, ...node.all, ...node.none].map(check => check.data)
              }))
            });
            return {
              violations: results.violations.map(clean),
              incomplete: results.incomplete.map(clean),
              passes: results.passes.map(item => ({ id: item.id, nodes: item.nodes.length }))
            };
          });
          Object.assign(result, audit, {
            fonts,
            errors,
            evaluatedTextNodes: audit.passes.reduce((count, item) => count + item.nodes, 0),
            status:
              audit.violations.length || errors.length
                ? 'issue'
                : audit.incomplete.length || !audit.passes.some(item => item.nodes > 0)
                  ? 'unknown'
                  : 'pass'
          });
        } catch (error) {
          result.error = error.message;
          result.errors = errors;
        } finally {
          page.off('pageerror', onError);
        }
        report.scenarios.push(result);
      }
      await page.close();
    })
  );
} finally {
  await browser.close();
  report.summary = {
    stories: stories.length,
    expectedScenarios: stories.length * palettes.length * 2,
    completedScenarios: report.scenarios.length,
    pass: report.scenarios.filter(item => item.status === 'pass').length,
    issue: report.scenarios.filter(item => item.status === 'issue').length,
    unknown: report.scenarios.filter(item => item.status === 'unknown').length
  };
  await writeFile(output, JSON.stringify(report, null, 2));
  console.log(JSON.stringify({ output, ...report.summary }));
}
