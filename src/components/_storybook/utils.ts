export const getStorybookImageSrc = (path: string): string => new URL(path.replace(/^\/+/, ''), document.baseURI).href;
