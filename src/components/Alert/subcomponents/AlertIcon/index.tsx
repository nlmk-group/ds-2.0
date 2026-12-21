import React, { FC } from 'react';

import IconAttentionWarningAlertErrorOutlined24 from '@components/Icon/IconsDirectory/System/AttentionWarningAlertErrorOutlined/24';
import IconInfoOutlined24 from '@components/Icon/IconsDirectory/System/InfoOutlined/24';
import IconSuccessOutlined24 from '@components/Icon/IconsDirectory/System/SuccessOutlined/24';
import StaticIcon from '@components/Icon/StaticIcon';
import type { TIconComponent } from '@components/Icon/types';

import { IAlertIconProps } from './types';

import { EAlertSeverity } from '../../enums';

const severityIcons: Record<EAlertSeverity, TIconComponent> = {
  [EAlertSeverity.success]: IconSuccessOutlined24,
  [EAlertSeverity.error]: IconAttentionWarningAlertErrorOutlined24,
  [EAlertSeverity.warning]: IconAttentionWarningAlertErrorOutlined24,
  [EAlertSeverity.info]: IconInfoOutlined24
};

const AlertIcon: FC<IAlertIconProps> = ({ severity = EAlertSeverity.success }) => {
  return (
    <StaticIcon glyph={severityIcons[severity]} htmlColor="var(--alert-icon-color, currentColor)" data-ui-alert-icon />
  );
};

export default AlertIcon;
