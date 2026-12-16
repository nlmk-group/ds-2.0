import React, { useState } from 'react';

import Editor from '@components/_storybook/Stories/components/Editor';
import FigmaEmbed from '@components/_storybook/Stories/components/FigmaEmbed';
import Header from '@components/_storybook/Stories/components/Header';
import Properties from '@components/_storybook/Stories/components/Properties';
import Tests from '@components/_storybook/Stories/components/Tests';
import '@components/_storybook/Stories/styles.css';
import { Tabs } from '@components/index';

import styles from '@components/_storybook/Stories/Stories.module.scss';

import { argsTypes } from './argsTypes';

enum TabIds {
  dev,
  design,
  tests
}

const COMPONENT_NAME = 'Typography';
const FIGMA_LINK =
  'https://www.figma.com/design/7GI4zrw0ZKhFKb6oMWvAK9/NLMK-Typo?node-id=5635-99311&t=GnmwsdqmCXZcM99O-1';

const Stories = (): JSX.Element => {
  const [activeTab, setActiveTab] = useState<TabIds>(TabIds.dev);

  const isActive = (tab: TabIds) => {
    return activeTab === tab;
  };

  return (
    <div className={styles.wrapper}>
      <Header
        title={COMPONENT_NAME}
        description={`Стили заголовков, основного текста и подписей.`}
        isStable
        codeLink={`https://github.com/nlmk-group/ds-2.0/tree/main/src/components/${COMPONENT_NAME}`}
        figmaLink={FIGMA_LINK}
      />

      <div className={styles.tabs}>
        <Tabs>
          <Tabs.Tab label="Разработчику" active={isActive(TabIds.dev)} onClick={() => setActiveTab(TabIds.dev)} />
          <Tabs.Tab label="Дизайнеру" active={isActive(TabIds.design)} onClick={() => setActiveTab(TabIds.design)} />
          <Tabs.Tab label="Тестирование" active={isActive(TabIds.tests)} onClick={() => setActiveTab(TabIds.tests)} />
        </Tabs>
      </div>

      {activeTab == TabIds.dev && (
        <>
          <Editor
            description="Иерархия текста в производственной сводке"
            code={`import { Box, Typography } from '@nlmk/ds-2.0';

const App = () => (
  <Box flexDirection="column" gap={12}>
    <Typography variant="Caption">Сменный отчёт · 08:00–20:00</Typography>
    <Typography variant="Heading2">Выпуск стали</Typography>
    <Typography variant="Body1">За смену выплавлено 2 450 тонн стали. Все партии прошли контроль качества.</Typography>
    <Typography variant="Body1-Medium">Следующая проба в 20:30</Typography>
  </Box>
);

export default App;`}
          />
          <Editor
            description="Выберите стиль, чтобы сравнить размер, интерлиньяж и начертание на одном тексте."
            code={`import { useState } from 'react';
import { Box, Typography } from '@nlmk/ds-2.0';

const SECTIONS = [
  { title: 'Заголовки (Headings)', variants: ['Heading1', 'Heading2', 'Heading3', 'Heading4'] },
  {
    title: 'Подзаголовки (Subheadings)',
    variants: ['Subheading1', 'Subheading2', 'Subheading2-Medium', 'Subheading3', 'Subheading3-Medium']
  },
  { title: 'Основной текст 18px (Body)', variants: ['Body', 'Body-Medium', 'Body-Bold'] },
  {
    title: 'Текст 16px (Body1)',
    variants: ['Body1', 'Body1-Medium', 'Body1Table-Medium', 'Body1Mono-Medium', 'Body1Mono-Bold', 'Body1-Bold']
  },
  {
    title: 'Текст 14px (Body2)',
    variants: ['Body2', 'Body2-Medium', 'Body2Mono-Medium', 'Body2Mono-Bold', 'Body2-Bold']
  },
  {
    title: 'Подписи 12px (Caption)',
    variants: ['Caption', 'Caption-Medium', 'Caption-Bold', 'CaptionMono', 'CaptionMono-Medium', 'CaptionMono-Bold']
  },
  { title: 'Дополнительный (Additional)', variants: ['Additional-Bold'] }
];

const App = () => {
  const [variant, setVariant] = useState('Body1');
  return (
    <Box flexDirection="column" gap={20}>
      <label>Стиль текста{' '}
        <select value={variant} onChange={event => setVariant(event.target.value)}>
          {SECTIONS.map(section => (
            <optgroup key={section.title} label={section.title}>
              {section.variants.map(value => <option key={value}>{value}</option>)}
            </optgroup>
          ))}
        </select>
      </label>
      <Typography variant={variant}>Участок непрерывного литья стали</Typography>
    </Box>
  );
};

export default App;`}
          />

          <Properties argsTypes={argsTypes} />
        </>
      )}
      {activeTab == TabIds.design && <FigmaEmbed url={FIGMA_LINK} />}
      {activeTab == TabIds.tests && <Tests componentName={COMPONENT_NAME} />}
    </div>
  );
};

export default Stories;
