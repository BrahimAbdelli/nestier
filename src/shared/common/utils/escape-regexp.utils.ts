const REGEXP_SPECIAL_CHARACTERS: RegExp = /[.*+?^${}()|[\]\\]/g;

export function escapeRegExp(value: string): string {
  return value.replace(REGEXP_SPECIAL_CHARACTERS, '\\$&');
}
