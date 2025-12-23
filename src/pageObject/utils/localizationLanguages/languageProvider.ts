import { languages } from "./languages";

//to check what language selected
export function getLang(code: string) {
  const lang = languages.find(l => l.languageCode === code);
  if (!lang) {
    throw new Error(`Language dataset not found for code: ${code}`);
  }
  return lang;
}