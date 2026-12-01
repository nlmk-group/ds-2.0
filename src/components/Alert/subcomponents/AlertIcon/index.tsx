import React, { FC } from 'react';

import { TIconName } from '@components/Icon/IconsDirectory/unionType';
import { Icon } from '@components/index';

import { IAlertIconProps } from './types';

import { EAlertSeverity } from '../../enums';

const severityStyles: Record<EAlertSeverity, string> = {
  [EAlertSeverity.success]: 'var(--foreground-success)',
  [EAlertSeverity.error]: 'var(--foreground-error)',
  [EAlertSeverity.warning]: 'var(--foreground-warning)',
  [EAlertSeverity.info]: 'var(--foreground-accent)'
};

const iconNames: Record<EAlertSeverity, TIconName> = {
  [EAlertSeverity.success]: 'IconSuccessOutlined24',
  [EAlertSeverity.error]: 'IconAttentionWarningAlertErrorOutlined24',
  [EAlertSeverity.warning]: 'IconAttentionWarningAlertErrorOutlined24',
  [EAlertSeverity.info]: 'IconInfoOutlined24'
};

const AlertIcon: FC<IAlertIconProps> = ({ severity = EAlertSeverity.success }) => {
  const htmlColor = severityStyles[severity];
  const iconName = iconNames[severity];
  return <Icon name={iconName} htmlColor={htmlColor} data-ui-alert-icon />;
};

export default AlertIcon;
