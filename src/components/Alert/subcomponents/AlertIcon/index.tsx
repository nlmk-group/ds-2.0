import React, { FC } from 'react';

import IconAttentionWarningAlertErrorOutlined24 from '@components/Icon/IconsDirectory/System/AttentionWarningAlertErrorOutlined/24';
import IconInfoOutlined24 from '@components/Icon/IconsDirectory/System/InfoOutlined/24';
import IconSuccessOutlined24 from '@components/Icon/IconsDirectory/System/SuccessOutlined/24';
import StaticIcon from '@components/Icon/StaticIcon';
import type { TIconComponent } from '@components/Icon/types';

import { IAlertIconProps } from './types';

import { EAlertSeverity } from '../../enums';

const severityStyles: Record<EAlertSeverity, string> = {
  [EAlertSeverity.success]: 'var(--alert-success-icon-color, var(--foreground-success, var(--spectrum-green-60)))',
  [EAlertSeverity.error]: 'var(--alert-error-icon-color, var(--foreground-error, var(--spectrum-red-60)))',
  [EAlertSeverity.warning]: 'var(--alert-warning-icon-color, var(--foreground-warning, var(--spectrum-orange-60)))',
  [EAlertSeverity.info]: 'var(--alert-info-icon-color, var(--brand-sapphire-60, var(--spectrum-sky-60)))'
};

const severityIcons: Record<EAlertSeverity, TIconComponent> = {
  [EAlertSeverity.success]: IconSuccessOutlined24,
  [EAlertSeverity.error]: IconAttentionWarningAlertErrorOutlined24,
  [EAlertSeverity.warning]: IconAttentionWarningAlertErrorOutlined24,
  [EAlertSeverity.info]: IconInfoOutlined24
};

const AlertIcon: FC<IAlertIconProps> = ({ severity = EAlertSeverity.success }) => {
  const htmlColor = severityStyles[severity];
  return <StaticIcon glyph={severityIcons[severity]} htmlColor={htmlColor} data-ui-alert-icon />;
};

export default AlertIcon;
