const postcss = require('postcss');

// Apply after Sass so nested and combined hover selectors are handled consistently.
const touchSafeHover = {
  postcssPlugin: 'nlmk-touch-safe-hover',
  Once(root) {
    const rules = [];
    root.walkRules(rule => {
      if (rule.selectors.some(selector => /:hover\b/.test(selector))) rules.push(rule);
    });

    for (const rule of rules) {
      const hoverSelectors = rule.selectors.filter(selector => /:hover\b/.test(selector));
      const otherSelectors = rule.selectors.filter(selector => !/:hover\b/.test(selector));
      const hoverRule = rule.clone({ selectors: hoverSelectors });
      const media = postcss.atRule({ name: 'media', params: '(hover: hover) and (pointer: fine)' });
      media.append(hoverRule);
      rule.after(media);
      // Do not disable focus/selected/active styles grouped with a hover selector.
      if (otherSelectors.length) rule.selectors = otherSelectors;
      else rule.remove();
    }
  }
};

module.exports = { plugins: [touchSafeHover] };
