/**
 * Lowercases and strips diacritics so "cancion" matches "canción".
 * Uses the standard `toLowerCase` (not `toLocaleLowerCase`) to avoid the
 * Turkish dotted-i locale surprise in search.
 */
export const normalizeText = (value: string) =>
  value
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase();
