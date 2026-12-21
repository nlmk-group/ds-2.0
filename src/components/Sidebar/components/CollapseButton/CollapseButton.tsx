import React, { forwardRef } from 'react';

import { ELocaleMapping } from '@components/declaration';
import IconChevronArrowRightOutlined32 from '@components/Icon/IconsDirectory/System/ChevronArrowRightOutlined/32';
import StaticIcon from '@components/Icon/StaticIcon';
import { ICollapseButtonProps } from '@components/Sidebar/types';
import Typography from '@components/Typography';

import styles from './CollapseButton.module.scss';

import { COLLAPSE_TEXTS } from '../../constants';

const CollapseButton = forwardRef<HTMLButtonElement, ICollapseButtonProps>(
  ({ isExpanded, onClick, locale = ELocaleMapping.ru }, ref) => {
    const texts = COLLAPSE_TEXTS[locale];
    const buttonText = isExpanded ? texts.collapse : texts.expand;

    return (
      <button
        ref={ref}
        type="button"
        className={styles.collapse}
        onClick={onClick}
        title={buttonText}
        aria-label={buttonText}
        aria-expanded={Boolean(isExpanded)}
        data-ui-sidebar-collapse-button
      >
        <div className={styles.arrow} data-expanded={isExpanded}>
          <StaticIcon glyph={IconChevronArrowRightOutlined32} containerSize={32} htmlColor="var(--unique-white)" />
        </div>

        {isExpanded && (
          <Typography variant="Body1-Medium" className={styles['collapse-text']}>
            {buttonText}
          </Typography>
        )}
      </button>
    );
  }
);

CollapseButton.displayName = 'CollapseButton';

export default CollapseButton;
