declare module 'virtual:nlmk-welcome' {
  export const colors: Record<'light' | 'dark', Record<string, string>>;
  export const iconCount: number;
  export const styleImports: { text: string; type: string }[];
  export const firstExample: typeof styleImports;
  export const componentImports: typeof styleImports;
}
