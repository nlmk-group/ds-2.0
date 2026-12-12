import React, { useState } from 'react';

import Editor from '@components/_storybook/Stories/components/Editor';
import Header from '@components/_storybook/Stories/components/Header';
import Properties from '@components/_storybook/Stories/components/Properties';
import Tests from '@components/_storybook/Stories/components/Tests';
import '@components/_storybook/Stories/styles.css';
import { Tabs } from '@components/index';

import styles from '@components/_storybook/Stories/Stories.module.scss';

import { argsTypes } from './argsTypes';

const basicCode = `import { Box, Button, DensityProvider, Input } from '@nlmk/ds-2.0';

export default () => (
  <DensityProvider density="touch">
    <Box flexDirection="column" gap={12}>
      <Input label="Номер плавки" defaultValue="2481" />
      <Box gap={12} flexWrap="wrap">
        <Button type="button">Подтвердить</Button>
        <Button type="button" size="s" variant="secondary">Отмена</Button>
      </Box>
    </Box>
  </DensityProvider>
)`;

const nestedCode = `import { Box, Button, DensityProvider, Typography } from '@nlmk/ds-2.0';

export default () => (
  <DensityProvider density="touch">
    <Box flexDirection="column" gap={12}>
      <Button type="button">Терминальная кнопка (48px)</Button>
      <DensityProvider density="default">
        <Box p={12} background="var(--steel-20)" borderRadius={4} gap={8} flexDirection="column">
          <Typography variant="Body2-Medium">Локальный компактный блок</Typography>
          <Button type="button" variant="secondary">Обычная кнопка (40px)</Button>
        </Box>
      </DensityProvider>
    </Box>
  </DensityProvider>
)`;

const switcherCode = `import { useState } from 'react';
import { Box, Button, Checkbox, DensityProvider, ToggleButtonGroup } from '@nlmk/ds-2.0';

export default () => {
  const [density, setDensity] = useState('default');

  return (
    <Box flexDirection="column" gap={12}>
      <ToggleButtonGroup size="s">
        {['default', 'touch', 'auto'].map(mode => (
          <ToggleButtonGroup.Button key={mode} active={density === mode} onClick={() => setDensity(mode)}>
            {mode}
          </ToggleButtonGroup.Button>
        ))}
      </ToggleButtonGroup>
      <DensityProvider density={density}>
        <Box gap={12} alignItems="center" flexWrap="wrap">
          <Button type="button">Сохранить</Button>
          <Checkbox label="Отметить партию" defaultChecked />
        </Box>
      </DensityProvider>
    </Box>
  );
}`;

const Stories = (): JSX.Element => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className={styles.wrapper}>
      <Header
        title="Density"
        description="DensityProvider и хук useDensity переключают размерные токены контролов между обычным (default: 40/32/28px), сенсорным (touch: 48/44/40px) и автоматическим (auto по pointer: coarse) режимами через атрибут data-density. По умолчанию поведение компонентов не меняется."
        isStable
        codeLink="https://github.com/nlmk-group/ds-2.0/tree/main/src/components/Density"
      />

      <div className={styles.tabs}>
        <Tabs>
          <Tabs.Tab label="Разработчику" active={0 === Number(activeTab)} onClick={() => setActiveTab(0)} />
          <Tabs.Tab label="Тестирование" active={1 === Number(activeTab)} onClick={() => setActiveTab(1)} />
        </Tabs>
      </div>

      {Number(activeTab) === 0 && (
        <>
          <Editor
            minHeight={240}
            description="Включение сенсорного режима touch для области интерфейса через DensityProvider."
            code={basicCode}
          />
          <Editor
            minHeight={240}
            description="Вложенное переопределение плотности: компактная секция default внутри touch-панели."
            code={nestedCode}
          />
          <Editor
            minHeight={260}
            description="Интерактивное переключение режимов default / touch / auto. Для переключения на уровне всего документа используйте хук useDensity()."
            code={switcherCode}
          />
          <Properties argsTypes={argsTypes} />
        </>
      )}

      {Number(activeTab) === 1 && <Tests componentName="Density" />}
    </div>
  );
};

export default Stories;
