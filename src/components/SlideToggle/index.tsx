import React, { FC, useMemo, useState } from 'react';

import { generateUUID } from '@components/declaration';
import IconChevronArrowDownOutlined16 from '@components/Icon/IconsDirectory/System/ChevronArrowDownOutlined/16';
import IconChevronArrowDownOutlined24 from '@components/Icon/IconsDirectory/System/ChevronArrowDownOutlined/24';
import { ESizeMapping } from '@components/SlideToggle/enum';
import Typography from '@components/Typography';
import clsx from 'clsx';

import { TSlideToggleProps } from './types';

import styles from './SlideToggle.module.scss';

/**
 * Компонент SlideToggle используется для отображения развертывающегося контента с заголовком и дополнительными элементами.
 *
 * @param {object} props - Свойства компонента.
 * @param {string | JSX.Element} props.title - Заголовок свайдера.
 * @param {ReactNode} [props.after] - Элемент после заголовка.
 * @param {boolean} props.isShow - Показан ли контент.
 * @param {boolean} props.defaultOpen - Открыт ли слайдер по умолчанию.
 * @param {() => void} [props.onToggle] - Функция, вызываемая при переключении.
 * @param {string} [props.className] - Дополнительные CSS классы.
 * @param {TSize} [props.size=ESizeMapping.default] - Размер свайдера.
 * @param {string} [props.iconWrapperId] - ID обертки для иконки.
 * @param {string} [props.titleWrapperId] - ID обертки для заголовка.
 * @param {string} [props.afterWrapperId] - ID обертки для элемента после заголовка.
 * @param {string} [props.contentWrapperId] - ID обертки для контента.
 * @returns {JSX.Element} - Компонент SlideToggle.
 */

const SlideToggle: FC<TSlideToggleProps> = ({
  title,
  children,
  className,
  defaultOpen,
  onToggle,
  isShow,
  size = ESizeMapping.default,
  after,
  iconWrapperId,
  titleWrapperId,
  afterWrapperId,
  contentWrapperId
}) => {
  const [open, setOpen] = useState<boolean>(defaultOpen ?? false);

  const handleToggle = () => {
    onToggle ? onToggle() : typeof isShow === 'undefined' && setOpen(open => !open);
  };

  const renderIcon = () => {
    return size === ESizeMapping.default ? (
      <IconChevronArrowDownOutlined24 htmlColor="var(--steel-90)" />
    ) : (
      <IconChevronArrowDownOutlined16 htmlColor="var(--steel-90)" />
    );
  };

  const titleId = useMemo(() => `titleId-${titleWrapperId || generateUUID()}`, [titleWrapperId]);
  const actionId = useMemo(() => `titleId-${afterWrapperId || generateUUID()}`, [afterWrapperId]);

  const labelId = titleId + '-label';

  const renderTitle = () => {
    return (
      <div className={styles['title-container']} id={titleId} data-ui-slide-toggle-title>
        {typeof title === 'string' ? (
          <Typography
            id={labelId}
            className={styles['label-wrapper']}
            variant={size === ESizeMapping.default ? 'Heading3' : 'Body1-Bold'}
            color="var(--steel-90)"
          >
            {title}
          </Typography>
        ) : (
          <div id={labelId} className={styles['label-wrapper']}>
            {title}
          </div>
        )}
        {after && (
          <div className={styles['action-block']} id={actionId} data-ui-slide-toggle-action-block>
            {after}
          </div>
        )}
      </div>
    );
  };

  const iconId = useMemo(() => `titleId-${iconWrapperId || generateUUID()}`, [iconWrapperId]);
  const contentId = useMemo(() => `titleId-${contentWrapperId || generateUUID()}`, [contentWrapperId]);

  return (
    <div className={clsx(styles['slide-toggle-wrapper'], className)} data-testid="slide-toggle-wrapper">
      <div className={clsx(styles['title-wrapper'], styles[`title-wrapper-${size}`])} onClick={handleToggle}>
        <button
          type="button"
          aria-labelledby={labelId}
          aria-controls={(isShow ?? open) ? contentId : undefined}
          aria-expanded={isShow ?? open}
          className={clsx(
            styles['icon-wrapper'],
            styles[`icon-wrapper-${size}`],
            (isShow ?? open) && styles['icon-wrapper-show']
          )}
          id={iconId}
          data-ui-slide-toggle-show-icon
        >
          {renderIcon()}
        </button>
        {renderTitle()}
      </div>
      {(isShow ?? open) && (
        <div
          id={contentId}
          className={clsx(
            styles['content-wrapper'],
            size === ESizeMapping.compact && styles['content-wrapper-compact']
          )}
          data-ui-slide-toggle-content
        >
          {children}
        </div>
      )}
    </div>
  );
};

export { SlideToggle };
export default SlideToggle;
