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

const FIGMA_LINK = 'https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=248-93353';

const Stories = (): JSX.Element => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className={styles.wrapper}>
      <Header
        title="Checkbox"
        description="Checkbox используется для выбора одного или нескольких параметров в форме. Компонент поддерживает контролируемый режим, промежуточное состояние и цветовую индикацию."
        isStable
        codeLink="https://github.com/nlmk-group/ds-2.0/tree/main/src/components/Checkbox"
        figmaLink={FIGMA_LINK}
      />

      <div className={styles.tabs}>
        <Tabs>
          <Tabs.Tab label="Разработчику" active={0 === Number(activeTab)} onClick={() => setActiveTab(0)} />
          <Tabs.Tab label="Дизайнеру" active={1 === Number(activeTab)} onClick={() => setActiveTab(1)} />
          <Tabs.Tab label="Тестирование" active={2 === Number(activeTab)} onClick={() => setActiveTab(2)} />
        </Tabs>
      </div>

      {Number(activeTab) == 0 && (
        <>
          <Editor
            minHeight={150}
            description="Базовый Checkbox в неконтролируемом режиме."
            code={`import { Checkbox } from '@nlmk/ds-2.0';

export default () => (
  <Checkbox onChange={() => console.log('Changed!')} />
)`}
          />

          <Editor
            description="Отмеченные флажки во всех четырёх цветах. Нажмите на флажок, чтобы снять отметку."
            code={`import { Checkbox } from '@nlmk/ds-2.0';

export default () =>(
  <>
    <Checkbox label="Основной" defaultChecked />
    <Checkbox label="Ошибка" color="error" defaultChecked />
    <Checkbox label="Предупреждение" color="warning" defaultChecked />
    <Checkbox label="Успех" color="success" defaultChecked />
  </>
)`}
          />

          <Editor
            description="Сценарии checked, disabled и indeterminate с подписью label."
            code={`import { Checkbox } from '@nlmk/ds-2.0';

export default () =>(
  <>
    <Checkbox label="Не выбран" />
    <Checkbox label="Выбран" defaultChecked />
    <Checkbox label="Недоступно" disabled />
    <Checkbox label="Частичный выбор" indeterminate />
    <Checkbox label="Частичный выбор недоступен" disabled indeterminate />
  </>
)`}
          />

          <Editor
            description="Промежуточное состояние parent-checkbox на основе дочерних элементов."
            code={`import { useState } from 'react';
import { Checkbox } from '@nlmk/ds-2.0';

export default () => {
  const [checked, setChecked] = useState([true, false]);

  const handleChange1 = (event: { target: { checked: boolean } }) => {
    setChecked([event.target.checked, event.target.checked]);
  };

  const handleChange2 = (event: { target: { checked: boolean } }) => {
    setChecked([event.target.checked, checked[1]]);
  };

  const handleChange3 = (event: { target: { checked: boolean } }) => {
    setChecked([checked[0], event.target.checked]);
  };

  const isCheckedMultiple = checked[0] !== checked[1];

  return (
            <>
              <Checkbox
                label="Все цеха"
                checked={checked[0] && checked[1]}
                indeterminate={isCheckedMultiple}
                onChange={handleChange1}
              />
              <Checkbox
                label="Прокатный цех"
                checked={checked[0]}
                onChange={handleChange2}
              />
              <Checkbox
                label="Литейный цех"
                checked={checked[1]}
                onChange={handleChange3}
              />
    </>
)}`}
          />
          <Editor
            description="Кастомизация через colored, className и style."
            code={`import { Checkbox } from '@nlmk/ds-2.0';

export default () =>(
  <>
    <Checkbox label="С цветовой индикацией" checked colored />
    <Checkbox
      label="Кастомный стиль"
      className="custom-checkbox"
      style={{ marginTop: 8 }}
    />
  </>
)`}
          />
          <Properties argsTypes={argsTypes} />
        </>
      )}
      {Number(activeTab) == 1 && <FigmaEmbed url={FIGMA_LINK} />}
      {Number(activeTab) == 2 && <Tests componentName="Checkbox" />}
    </div>
  );
};

export default Stories;
