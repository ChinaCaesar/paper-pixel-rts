// Interface language: ?lang=zh or ?lang=en, otherwise the browser's own.
const asked = new URLSearchParams(location.search).get("lang") ?? navigator.language;
export const ZH = asked.toLowerCase().startsWith("zh");
export const tr = (zh: string, en: string) => (ZH ? zh : en);
