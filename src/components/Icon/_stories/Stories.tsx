import React, { useState } from 'react';

import { lightCodeTheme } from '@components/_storybook/codeTheme';
import CopyCodeButton from '@components/_storybook/Stories/components/CopyCodeButton';
import Editor from '@components/_storybook/Stories/components/Editor';
import Header from '@components/_storybook/Stories/components/Header';
import Properties from '@components/_storybook/Stories/components/Properties';
import Tests from '@components/_storybook/Stories/components/Tests';
import '@components/_storybook/Stories/styles.css';
import { usePreviewTheme } from '@components/_storybook/Stories/usePreviewTheme';
import { Tabs } from '@components/index';
import { Themes } from '@components/Theme/types';
import { Highlight, Prism, themes } from 'prism-react-renderer';

import exampleStyles from './Icon.module.scss';
import styles from '@components/_storybook/Stories/Stories.module.scss';

import { argsTypes } from './argsTypes';
import IconCatalog from './IconCatalog';

enum TabIds {
  dev,
  catalog,
  tests
}

Prism.languages['shell-command'] = {
  function: /^\S+/m,
  keyword: /\binstall\b/,
  variable: /-D\b/,
  string: /[^\s]+/
};

function BuildSnippet({ code, shell = false }: { code: string; shell?: boolean }) {
  const theme = usePreviewTheme();
  return (
    <Highlight
      code={code}
      language={shell ? 'shell-command' : 'javascript'}
      theme={theme === Themes.DARK ? themes.vsDark : lightCodeTheme}
    >
      {({ tokens, style, getTokenProps }) => (
        <pre className={shell ? undefined : exampleStyles.buildSource} style={style}>
          <code>
            {tokens.map((line, i) => (
              <React.Fragment key={i}>
                {i > 0 && '\n'}
                <span className={shell ? undefined : exampleStyles.buildLine}>
                  {line.map((token, key) => (
                    <span key={key} {...getTokenProps({ token })} />
                  ))}
                </span>
              </React.Fragment>
            ))}
          </code>
        </pre>
      )}
    </Highlight>
  );
}

const COMPONENT_NAME = 'Icon';

const defaultIconCode = `import { Icon, OptionItem, SimpleSelect } from '@nlmk/ds-2.0';
import { useState } from 'react';

const App = () => {
  const [equipment, setEquipment] = useState('crane');
  const name = equipment === 'crane' ? 'IconTackleCrane24' : 'IconSearchOutlined24';
  return (
    <>
      <SimpleSelect
        label="Иконка каталога"
        value={equipment}
        onChange={value => setEquipment(String(value))}
        style={{ width: 220 }}
      >
        <OptionItem value="crane" label="Кран">Кран</OptionItem>
        <OptionItem value="search" label="Поиск">Поиск</OptionItem>
      </SimpleSelect>
      <Icon name={name} color="primary" containerSize={32} />
    </>
  );
};

export default App;
`;

const singleFileBuild = `import { build } from 'esbuild';

await build({
  entryPoints: ['src/main.tsx'],
  outfile: 'dist/app.js',
  bundle: true,
  minify: true,
  jsx: 'automatic',
  splitting: false,
  conditions: ['module', 'nlmk-single-file']
});`;

const inheritColorCode = `import { Icon } from '@nlmk/ds-2.0';

const App = () => (
  <Icon
    name="IconSearchOutlined24"
    color="inherit"
    htmlColor="#0B74DE"
  />
)

export default App;
`;

const badgeIconCode = `import { Badge, Icon } from '@nlmk/ds-2.0';

const App = () => (
  <Icon
    name="IconAddPlusCircleFilled32"
    badge={<Badge size="s" color="error">9</Badge>}
  />
)

export default App;
`;

const standaloneIconCode = `import { Button, IconSearchOutlined24 } from '@nlmk/ds-2.0';

const App = () => <Button startIcon={<IconSearchOutlined24 />}>Поиск</Button>;

export default App;
`;

const iconSetCode = `import { Button, IconSearchOutlined24, IconCloseOutlined24 } from '@nlmk/ds-2.0';
import { createIconSet } from '@nlmk/ds-2.0/createIconSet';
import { useState } from 'react';

const SearchIcon = createIconSet({ search: IconSearchOutlined24, close: IconCloseOutlined24 });

const App = () => {
  const [open, setOpen] = useState(false);
  return (
    <Button startIcon={<SearchIcon name={open ? 'close' : 'search'} />} onClick={() => setOpen(!open)}>
      {open ? 'Закрыть поиск' : 'Открыть поиск'}
    </Button>
  );
};

export default App;
`;

const Stories = (): JSX.Element => {
  const [activeTab, setActiveTab] = useState<TabIds>(TabIds.catalog);

  const isActive = (tab: TabIds) => {
    return activeTab === tab;
  };

  return (
    <div className={styles.wrapper}>
      <Header
        title={COMPONENT_NAME}
        description={
          <span className={exampleStyles.iconIntro}>
            Если иконка известна заранее, импортируйте её по имени, например <code>IconSearchOutlined24</code>. Для
            выбора из небольшого набора используйте <code>createIconSet</code>. Если с сервера может прийти любое имя из
            каталога, используйте <code>{'<Icon name={iconName} />'}</code>. В этом случае в стартовый JS попадает
            список загрузчиков, а сами иконки подгружаются по мере использования при разделении сборки на чанки.
          </span>
        }
        isStable
        codeLink={`https://github.com/nlmk-group/ds-2.0/tree/main/src/components/${COMPONENT_NAME}`}
      />
      <div className={styles.tabs}>
        <Tabs>
          <Tabs.Tab label="Каталог" active={isActive(TabIds.catalog)} onClick={() => setActiveTab(TabIds.catalog)} />
          <Tabs.Tab label="Примеры кода" active={isActive(TabIds.dev)} onClick={() => setActiveTab(TabIds.dev)} />
          <Tabs.Tab label="Тестирование" active={isActive(TabIds.tests)} onClick={() => setActiveTab(TabIds.tests)} />
        </Tabs>
      </div>

      {isActive(TabIds.catalog) && <IconCatalog />}
      {activeTab == TabIds.dev && (
        <>
          <Editor description="Иконка в кнопке: передайте её в startIcon или endIcon." code={standaloneIconCode} />
          <Editor
            description="Используйте createIconSet, когда заранее известны все варианты. Нажмите кнопку, чтобы сменить иконку."
            code={iconSetCode}
          />
          <Editor
            description="Если имя приходит из данных, передайте его в Icon. Выберите иконку в списке."
            code={defaultIconCode}
          />
          <Editor description="Пользовательский цвет через color=inherit и htmlColor." code={inheritColorCode} />
          <Editor description="Отображение бейджа поверх иконки через prop badge." code={badgeIconCode} />
          <section className={exampleStyles.buildGuide} aria-labelledby="icon-esbuild-heading">
            <h3 id="icon-esbuild-heading">Весь каталог иконок в одном JS-файле</h3>
            <p>
              Для приложения, где пользователь может выбрать любую иконку, включите <code>nlmk-single-file</code> в
              esbuild. Тогда <code>Icon</code> по имени и именованные импорты используют одну копию каждого SVG.
            </p>
            <div className={exampleStyles.buildLayout}>
              <div className={exampleStyles.buildSteps}>
                <h4>Установите зависимости</h4>
                <BuildSnippet
                  shell
                  code={`npm install @nlmk/ds-2.0@2.33.4
npm install -D esbuild`}
                />
                <h4>Настройте сборку</h4>
                <p>
                  Сохраните <code>build.mjs</code> в корне проекта. Замените <code>src/main.tsx</code> на свой входной
                  файл. Если сборка уже настроена, добавьте <code>nlmk-single-file</code> к существующим условиям и
                  укажите <code>splitting: false</code>.
                </p>
                <h4>Запустите сборку</h4>
                <BuildSnippet shell code="node build.mjs" />
                <p>
                  Результат появится в <code>dist/app.js</code>.
                </p>
              </div>
              <div className={exampleStyles.buildFile}>
                <div className={exampleStyles.buildToolbar}>
                  <strong>build.mjs</strong>
                  <CopyCodeButton code={singleFileBuild} label="Копировать build.mjs" />
                </div>
                <BuildSnippet code={singleFileBuild} />
              </div>
            </div>
            <p className={exampleStyles.buildResult}>
              <strong>На 400 кБ меньше после gzip.</strong> Полный каталог в контрольной сборке занимает 819 кБ вместо 1
              219 кБ. В файл вошли все 1 807 иконок по одному разу.
            </p>
          </section>
        </>
      )}
      {activeTab !== TabIds.tests && <Properties argsTypes={argsTypes} />}
      {activeTab == TabIds.tests && <Tests componentName={COMPONENT_NAME} />}
    </div>
  );
};

export default Stories;
