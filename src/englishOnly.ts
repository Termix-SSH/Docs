/** Whether a page only exists in English, see docusaurus.config.ts. */
export const isEnglishOnly = (pathname: string): boolean =>
  /^\/(develop|plugins|api)(\/|$)/.test(pathname);
