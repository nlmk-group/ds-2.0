import React, { FC } from 'react';

import Button from '@components/Button';
import IconChevronArrowDownOutlined24 from '@components/Icon/IconsDirectory/System/ChevronArrowDownOutlined/24';
import { IconColor } from '@components/Icon/types';
import clsx from 'clsx';

import { IArrowButtonProps } from './types';

import styles from './ArrowButton.module.scss';

import { EArrowButtonColor } from './enums';

type TIconColor = `${IconColor}`;

const ArrowButton: FC<IArrowButtonProps> = ({
  disabled,
  color = EArrowButtonColor.primary,
  isOpen,
  toggleDropdown,
  buttonRef,
  tabIndex
}) => {
  const colorsArray = Object.values(EArrowButtonColor);
  const getIconColor = (): TIconColor => {
    if (colorsArray.includes(EArrowButtonColor[color])) {
      return color;
    }
    return EArrowButtonColor.primary;
  };

  return (
    <Button
      ref={buttonRef}
      type="button"
      iconButton={
        <div className={clsx(styles.arrow, isOpen && styles.open)}>
          <IconChevronArrowDownOutlined24 color={getIconColor()} />
        </div>
      }
      color="ghost"
      variant="secondary"
      size="s"
      aria-label={isOpen ? 'Закрыть список' : 'Открыть список'}
      aria-expanded={isOpen}
      tabIndex={tabIndex}
      onMouseDown={event => event.preventDefault()}
      onClick={toggleDropdown}
      className={clsx(styles.button, {
        [styles.disabled]: disabled
      })}
      disabled={disabled}
      data-ui-select-arrow-button
      data-testid="ARROW_BUTTON"
    />
  );
};

export { ArrowButton };
export default ArrowButton;
