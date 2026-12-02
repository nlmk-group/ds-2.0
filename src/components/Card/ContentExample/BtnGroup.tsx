import React, { FC } from 'react';

import IconArticleOutlined24 from '@components/Icon/IconsDirectory/System/ArticleOutlined/24';
import StaticIcon from '@components/Icon/StaticIcon';
import { Button } from '@components/index';

import { IBtnGroup } from './types';

const BtnGroup: FC<IBtnGroup> = ({ primaryButton, secondaryButton }) => {
  return (
    <div style={{ display: 'flex', gap: '8px' }}>
      {primaryButton !== null && (
        <div data-testid="CARD_BUTTON_PRIMARY">
          <Button
            type="button"
            startIcon={
              primaryButton.startIcon || (
                <StaticIcon
                  glyph={IconArticleOutlined24}
                  containerSize={24}
                  htmlColor={'var(--assigned-colors-button-main-text)'}
                />
              )
            }
            onClick={primaryButton.onClick}
          >
            {primaryButton.label}
          </Button>
        </div>
      )}
      {secondaryButton !== null && (
        <div data-testid="CARD_BUTTON_SECONDARY">
          <Button
            type="button"
            color="ghost"
            variant="secondary"
            startIcon={secondaryButton.startIcon}
            onClick={secondaryButton.onClick}
          >
            {secondaryButton.label}
          </Button>
        </div>
      )}
    </div>
  );
};

export default BtnGroup;
