import React, { cloneElement, FC } from 'react';

import IconChevronArrowRightOutlined24 from '@components/Icon/IconsDirectory/System/ChevronArrowRightOutlined/24';
import StaticIcon from '@components/Icon/StaticIcon';
import clsx from 'clsx';

import styles from '../Breadcrumbs.module.scss';

import { ICrumbProps, IInternalCrumbProps } from '../types';

const Crumb: FC<IInternalCrumbProps> = ({ isLast = false, showSeparator = true, children }) => {
  const childProps = children.props as any;
  const title = childProps.children;
  const isTitleString = typeof title === 'string';
  return (
    <div className={clsx(styles.crumb, isLast && styles.isLast, childProps.className)} data-ui-crumb>
      {cloneElement(children, {
        'data-testid': 'LINK_HREF',
        'className': clsx(styles.link, childProps.className),
        'data-link-width': true,
        ...(isTitleString && { title: title })
      } as any)}
      {showSeparator && (
        <div className={styles.separator} data-ui-crumb-separator data-testid="CRUMB_SEPARATOR">
          <StaticIcon glyph={IconChevronArrowRightOutlined24} containerSize={16} />
        </div>
      )}
    </div>
  );
};

Crumb.displayName = 'Crumb';

const PublicCrumb: FC<ICrumbProps> = props => <Crumb {...(props as IInternalCrumbProps)} />;
PublicCrumb.displayName = 'Crumb';

export default PublicCrumb;
