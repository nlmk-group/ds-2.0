import { styled } from 'storybook/theming';

export const ToolbarSegments = styled.div(({ theme }) => ({
  'colorScheme': theme.base,
  'display': 'inline-flex',
  'alignItems': 'center',
  'gap': 2,
  'margin': '0 6px',
  'padding': 2,
  'border': `1px solid ${theme.appBorderColor}`,
  'borderRadius': theme.appBorderRadius,
  'background': theme.background.app,
  '& button': { gap: 6, height: 26, backgroundColor: theme.background.app },
  '& button[aria-pressed="true"]': {
    backgroundColor: `color-mix(in srgb, ${theme.color.secondary} 7%, ${theme.background.app})`
  },
  '& button:hover:not(:disabled)': {
    color: theme.base === 'dark' ? theme.color.defaultText : 'var(--brand-sapphire-60)',
    backgroundColor: `color-mix(in srgb, ${theme.color.secondary} 14%, ${theme.background.app})`
  },
  ...(theme.base === 'dark' && {
    '& button:not(:disabled)': { color: theme.color.defaultText },
    '& button[aria-pressed="true"]:not(:disabled)': {
      color: `color-mix(in srgb, ${theme.color.secondary} 25%, ${theme.color.defaultText})`
    }
  }),
  '@media (max-width: 700px)': { '& button span': { display: 'none' } }
}));
