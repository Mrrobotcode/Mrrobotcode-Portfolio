import es from './es.json';
import en from './en.json';
export type Lang = 'es' | 'en';
export type Dictionary = typeof es;
const dictionaries: Record<Lang, Dictionary> = { es, en };
export const ui = (lang: Lang): Dictionary => dictionaries[lang];
export const route = (lang: Lang): string => (lang === 'es' ? '/' : '/en/');
export const sections = [
  'sobre-mi',
  'experiencia',
  'proyectos',
  'habilidades',
  'certificaciones',
  'contacto',
] as const;
