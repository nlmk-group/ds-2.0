import React from 'react';

import styles from './Button.module.scss';

import { Button } from '../index';
import { IButtonProps } from '../types';
import argsTypes, { iconOptions } from './argsTypes';
import FavoriteButton from './FavoriteButton';
import favoriteSource from './FavoriteButton.tsx?raw';
import SelectionButtons from './SelectionButtons';
import selectionSource from './SelectionButtons.tsx?raw';

export default {
  title: 'Components/Button/Stories',
  component: Button,
  argTypes: argsTypes
};

export const ButtonDefault = (args: IButtonProps): JSX.Element => (
  <Button type="button" {...args} aria-label={args.iconButton ? 'Сохранить' : undefined} />
);
ButtonDefault.decorators = [
  (Story: React.ComponentType) => (
    <div className={styles.wrapper}>
      <Story />
    </div>
  )
];
ButtonDefault.storyName = 'Основная кнопка';
ButtonDefault.args = { children: 'Сохранить' };
ButtonDefault.parameters = {
  jsx: {
    displayName: (element: React.ReactElement) =>
      Object.entries(iconOptions).find(([, icon]) => icon?.type === element.type)?.[0] || 'Button'
  },
  docs: {
    source: {
      type: 'dynamic',
      transform: (jsx: string) => {
        const names = new Set(['Button', ...Array.from(jsx.matchAll(/<(Icon\w+)/g), match => match[1])]);
        return `import { ${Array.from(names).join(', ')} } from '@nlmk/ds-2.0';\n\nexport default () => (\n  ${jsx}\n);`;
      }
    }
  }
};

const exampleParameters = (source: string) => ({
  docs: { source: { code: source.replace("'./exampleComponents'", "'@nlmk/ds-2.0'") } },
  controls: { disable: true }
});

export const IconButtons = () => <FavoriteButton />;
IconButtons.storyName = 'Кнопка-иконка в избранном';
IconButtons.parameters = exampleParameters(favoriteSource);

export const ButtonsWithElements = () => (
  <div className={styles.actionGroup}>
    <SelectionButtons />
  </div>
);
ButtonsWithElements.storyName = 'Группа действий с иконками и счётчиком';
ButtonsWithElements.parameters = exampleParameters(selectionSource);
