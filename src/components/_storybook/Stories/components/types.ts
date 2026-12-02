import type { ReactNode } from 'react';

/**
 * Props interface for a component
 * @property {string} title - Title of the component
 * @property {ReactNode} description - Description of the component
 * @property {boolean} isBeta - Whether the component is in beta or not
 * @property {boolean} isStable - Whether the component is stable or not
 * @property {string} figmaLink - Link to the Figma design of the component
 * @property {string} codeLink - Link to the code implementation of the component
 */
export interface HeaderProps {
  title?: string;
  description?: ReactNode;
  isBeta?: boolean;
  isDeprecated?: boolean;
  isStable?: boolean;
  figmaLink?: string;
  codeLink?: string;
}

export interface ICodeSandboxParameters {
  files: Record<
    string,
    {
      content: string | Record<string, any>;
      isBinary?: boolean;
    }
  >;
}
