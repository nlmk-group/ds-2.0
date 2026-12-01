import { themes } from 'prism-react-renderer';

export const lightCodeTheme = {
  ...themes.vsLight,
  styles: [
    ...themes.vsLight.styles,
    { types: ['attr-name'], style: { color: '#9e2234' } },
    { types: ['number', 'variable', 'inserted'], style: { color: '#21663e' } }
  ]
};
