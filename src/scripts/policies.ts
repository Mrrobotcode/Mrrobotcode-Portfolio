export type Theme = 'light' | 'dark' | 'system';
export function normalizeTheme(value: unknown): Theme {
  return value === 'light' || value === 'dark' ? value : 'system';
}
export function resolveTheme(theme: Theme, dark: boolean): 'light' | 'dark' {
  return theme === 'system' ? (dark ? 'dark' : 'light') : theme;
}
export function galleryIndex(
  index: number,
  direction: number,
  length: number,
): number {
  return length > 0 ? (index + direction + length) % length : 0;
}
export type ContactValues = Record<
  'from_name' | 'from_email' | 'subject' | 'message',
  string
>;
export function validateContact(
  values: ContactValues,
): Partial<Record<keyof ContactValues, 'required' | 'invalidEmail'>> {
  const errors: Partial<
    Record<keyof ContactValues, 'required' | 'invalidEmail'>
  > = {};
  for (const key of Object.keys(values) as (keyof ContactValues)[]) {
    if (!values[key].trim()) errors[key] = 'required';
  }
  if (
    values.from_email.trim() &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.from_email.trim())
  )
    errors.from_email = 'invalidEmail';
  return errors;
}
export function canSend(last: number, now: number): boolean {
  return !last || now - last >= 30_000;
}
