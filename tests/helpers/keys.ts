/** The keys of a translation file as dotted paths, such as `navigation.home`. */
export function keysOf(messages: object, prefix = ''): string[] {
  return Object.entries(messages).flatMap(([key, value]) =>
    typeof value === 'object' && value !== null
      ? keysOf(value, `${prefix}${key}.`)
      : [`${prefix}${key}`]
  );
}

/** The keys that only one of two translation files has. Both lists are empty when the files agree. */
export function keyDifference(
  first: object,
  second: object
): { onlyInFirst: string[]; onlyInSecond: string[] } {
  const firstKeys = keysOf(first);
  const secondKeys = keysOf(second);
  return {
    onlyInFirst: firstKeys.filter((key) => !secondKeys.includes(key)),
    onlyInSecond: secondKeys.filter((key) => !firstKeys.includes(key)),
  };
}
