import React, { FC } from 'react';

import IconAttentionWarningAlertErrorOutlined24 from '@components/Icon/IconsDirectory/System/AttentionWarningAlertErrorOutlined/24';
import IconInfoOutlined24 from '@components/Icon/IconsDirectory/System/InfoOutlined/24';
import IconSuccessOutlined24 from '@components/Icon/IconsDirectory/System/SuccessOutlined/24';
import StaticIcon from '@components/Icon/StaticIcon';
import type { TIconComponent } from '@components/Icon/types';

import { IAlertIconProps } from './types';

import { EAlertSeverity } from '../../enums';

const severityStyles: Record<EAlertSeverity, string> = {
  [EAlertSeverity.success]: 'var(--ds-accent-alert-success-icon-color, var(--foreground-success))',
  [EAlertSeverity.error]: 'var(--ds-accent-alert-error-icon-color, var(--spectrum-red-60))',
  [EAlertSeverity.warning]: 'var(--ds-accent-alert-warning-icon-color, var(--foreground-warning))',
  [EAlertSeverity.info]: 'var(--ds-accent-alert-info-icon-color, var(--foreground-accent))'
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
