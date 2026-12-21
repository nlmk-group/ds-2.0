import React, { FC, useContext } from 'react';

import Button from '@components/Button';
import { ELocaleMapping } from '@components/declaration';
import IconChevronArrowLeftOutlined24 from '@components/Icon/IconsDirectory/System/ChevronArrowLeftOutlined/24';
import IconEnterOutlined24 from '@components/Icon/IconsDirectory/System/EnterOutlined/24';
import IconExitOutlined24 from '@components/Icon/IconsDirectory/System/ExitOutlined/24';
import { LogoSvgIcon } from '@components/Icon/IconsInternal';
import StaticIcon from '@components/Icon/StaticIcon';
import Scrollbar from '@components/Scrollbar';
import { useInertRef } from '@components/Sidebar/hooks/useInertRef';
import Typography from '@components/Typography';
import clsx from 'clsx';

import styles from './AdaptiveMenu.module.scss';

import { COLLAPSE_TEXTS } from '../../constants';
import { SidebarProperties } from '../../context';
import { IAdaptiveMenuProps, ISidebarProperties } from '../../types';

/**
 * AdaptiveMenu — содержимое развёрнутого адаптивного drawer Sidebar.
 *
 * Рендерит строку закрытия, бар компании, UserControl и секции пунктов. Раскрытие
 * подменю работает как в десктопной версии — через fly-out <Submenu>, который
 * рендерится в самом Sidebar, поэтому собственной логики подменю здесь нет.
 *
 * @param {IAdaptiveMenuProps} props - Свойства адаптивного меню.
 * @returns {JSX.Element} - Адаптивный drawer.
 */
const AdaptiveMenu: FC<IAdaptiveMenuProps> = ({
  covered,
  logo,
  systemName,
  locale = ELocaleMapping.ru,
  isLoggedIn,
  onLogin,
  onLogout,
  onClickLogo,
  userControl,
  topSectionItems,
  bottomSectionItems
}) => {
  const { collapseSidebar } = useContext<ISidebarProperties>(SidebarProperties);

  const { ref } = useInertRef(covered);
  const actionProps = isLoggedIn
    ? {
        glyph: IconExitOutlined24,
        title: 'Выйти',
        onClick: onLogout
      }
    : {
        glyph: IconEnterOutlined24,
        title: 'Войти',
        onClick: onLogin
      };

  return (
    <div className={styles.drawer} ref={ref} data-ui-sidebar-adaptive-menu>
      <button type="button" className={styles.collapseRow} onClick={collapseSidebar} data-ui-sidebar-collapse-button>
        <span className={styles.collapseIcon}>
          <StaticIcon glyph={IconChevronArrowLeftOutlined24} containerSize={24} htmlColor="var(--unique-white)" />
        </span>
        <Typography variant="Body1-Medium" color="var(--unique-white)">
          {COLLAPSE_TEXTS[locale].collapse}
        </Typography>
      </button>

      <div className={styles.company}>
        <div
          className={clsx(styles.logo, { [styles.clickable]: onClickLogo })}
          onClick={onClickLogo}
          data-ui-sidebar-logo
        >
          {logo || <LogoSvgIcon />}
        </div>
        {systemName && (
          <Typography
            variant="Body1-Medium"
            color="var(--unique-white)"
            className={styles.companyName}
            title={systemName}
          >
            {systemName}
          </Typography>
        )}
        {actionProps.onClick && (
          <Button
            type="button"
            size="s"
            color="ghost"
            variant="secondary"
            onClick={actionProps.onClick}
            className={styles.companyAction}
            iconButton={<StaticIcon glyph={actionProps.glyph} htmlColor="var(--unique-white)" />}
            title={actionProps.title}
            data-ui-sidebar-action-button
          />
        )}
      </div>

      {userControl}

      <Scrollbar className={styles.body}>
        <div className={styles.topSection} data-ui-sidebar-top-section>
          {topSectionItems}
        </div>
        <div className={styles.bottomSection} data-ui-sidebar-bottom-section>
          {bottomSectionItems}
        </div>
      </Scrollbar>
    </div>
  );
};

AdaptiveMenu.displayName = 'AdaptiveMenu';

export default AdaptiveMenu;
