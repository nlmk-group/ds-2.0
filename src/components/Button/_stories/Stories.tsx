import React, { useState } from 'react';

import Editor from '@components/_storybook/Stories/components/Editor';
import FigmaEmbed from '@components/_storybook/Stories/components/FigmaEmbed';
import Header from '@components/_storybook/Stories/components/Header';
import Properties from '@components/_storybook/Stories/components/Properties';
import Tests from '@components/_storybook/Stories/components/Tests';
import '@components/_storybook/Stories/styles.css';
import { Tabs } from '@components/index';

import styles from '@components/_storybook/Stories/Stories.module.scss';

import argsTypes from './argsTypes';
import { loadingButtonExample } from './loadingButtonExample';

const FIGMA_LINK = 'https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=117-712';

const Stories = (): JSX.Element => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className={styles.wrapper}>
      <Header
        title="Button"
        description="Button запускает пользовательское действие и поддерживает настройку внешнего вида через размер, цвет, вариант, иконки и бейджи. Компонент включает текстовый и icon-only режимы."
        isStable
        codeLink="https://github.com/nlmk-group/ds-2.0/tree/main/src/components/Button"
        figmaLink={FIGMA_LINK}
      />

      <div className={styles.tabs}>
        <Tabs>
          <Tabs.Tab label="Разработчику" active={0 === Number(activeTab)} onClick={() => setActiveTab(0)} />
          <Tabs.Tab label="Дизайнеру" active={1 === Number(activeTab)} onClick={() => setActiveTab(1)} />
          <Tabs.Tab label="Тестирование" active={2 === Number(activeTab)} onClick={() => setActiveTab(2)} />
        </Tabs>
      </div>

      {Number(activeTab) === 0 && (
        <>
          <Editor
            description="Сравнение размеров кнопки."
            code={`import { Button } from '@nlmk/ds-2.0';

export default () => (
  <>
    <Button type="button">
      Подтвердить
    </Button>
    <Button type="button" size="s">
      Подтвердить
    </Button>
    <Button type="button" size="xs">
      Подтвердить
    </Button>
  </>
)`}
          />

          <Editor
            minHeight={200}
            description="Компактная кнопка с индикатором 16 px. Нажмите «Сохранить», чтобы увидеть состояние загрузки."
            code={loadingButtonExample}
          />
          <Editor
            minHeight={500}
            description="Цветовые схемы и варианты отображения кнопки."
            code={`import { Button, Box } from '@nlmk/ds-2.0';

const exampleStyles = \`
  html[data-theme="light-theme"] .high-contrast-palette [data-button-info-error-primary] {
    --button-error-primary-background: color-mix(in srgb, var(--spectrum-red-60) 82%, var(--unique-black));
    --button-error-primary-hover-background: color-mix(in srgb, var(--spectrum-red-60) 92%, var(--unique-black));
    --button-error-primary-color: var(--unique-white);
  }
\`;

export default () => (
  <Box display="flex" flexDirection="column" gap={12}>
    <style>{exampleStyles}</style>
    <Box display="flex" gap={8}>
      <Button type="button" color="brand">Основная · сплошная</Button>
      <Button type="button" color="brand" variant="secondary">Основная · вторичная</Button>
    </Box>

    <Box display="flex" gap={8}>
      <Button type="button" color="grey">Нейтральная · сплошная</Button>
      <Button type="button" color="grey" variant="secondary">Нейтральная · вторичная</Button>
    </Box>

    <Box display="flex" gap={8}>
      <Button type="button" color="ghost">Прозрачная · сплошная</Button>
      <Button type="button" color="ghost" variant="secondary">Прозрачная · вторичная</Button>
    </Box>

    <Box display="flex" gap={8}>
      <Button type="button" color="error" data-button-info-error-primary="">Ошибка · сплошная</Button>
      <Button type="button" color="error" variant="secondary">Ошибка · вторичная</Button>
    </Box>

    <Box display="flex" gap={8}>
      <Button type="button" color="warning">Предупреждение · сплошная</Button>
      <Button type="button" color="warning" variant="secondary">Предупреждение · вторичная</Button>
    </Box>

    <Box display="flex" gap={8}>
      <Button type="button" color="success">Успех · сплошная</Button>
      <Button type="button" color="success" variant="secondary">Успех · вторичная</Button>
    </Box>
  </Box>
)`}
          />
          <Editor
            description="Кнопка с иконкой в начале и в конце текста."
            code={`import { Button, IconArrowLeftOutlined24, IconArrowRightOutlined24 } from '@nlmk/ds-2.0';

export default () => (
  <>
    <Button
      type="button"
      startIcon={<IconArrowLeftOutlined24 />}
    >
      Назад
    </Button>
    <Button
      type="button"
      endIcon={<IconArrowRightOutlined24 />}
      variant="secondary"
    >
      Далее
    </Button>
  </>
)`}
          />
          <Editor
            description="Кнопка с бейджами в начале и в конце текста."
            code={`import { Button } from '@nlmk/ds-2.0';

export default () => (
  <>
    <Button type="button" startBadge={2}>
      Входящие
    </Button>
    <Button type="button" endBadge={12} variant="secondary">
      Уведомления
    </Button>
  </>
)`}
          />
          <Editor
            description="Режим iconButton для компактных действий."
            code={`import { Button, IconDeleteBinOutlined24, IconArticleOutlined24 } from '@nlmk/ds-2.0';

export default () => (
  <>
    <Button
      type="button"
      iconButton={<IconArticleOutlined24 />}
      aria-label="Открыть"
    />
    <Button
      type="button"
      color="error"
      variant="secondary"
      iconButton={<IconDeleteBinOutlined24 />}
      aria-label="Удалить"
    />
  </>
)`}
          />
          <Editor
            description="Состояние disabled для блокировки действия."
            code={`import { Button } from '@nlmk/ds-2.0';

export default () => (
  <>
    <Button type="button" disabled>
      Недоступно
    </Button>
    <Button type="button" variant="secondary" color="grey" disabled>
      Недоступно
    </Button>
  </>
)`}
          />
          <Editor
            description="Кастомизация кнопки через className и style."
            code={`import { Button } from '@nlmk/ds-2.0';

export default () => (
  <Button
    type="button"
    className="custom-button"
    style={{ minWidth: 180 }}
  >
    Кастомная кнопка
  </Button>
)`}
          />

          <Properties argsTypes={argsTypes} />
        </>
      )}
      {Number(activeTab) === 1 && <FigmaEmbed url={FIGMA_LINK} />}
      {Number(activeTab) === 2 && <Tests componentName="Button" />}
    </div>
  );
};

export default Stories;
