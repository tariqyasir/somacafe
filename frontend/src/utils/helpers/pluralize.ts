// @ts-nocheck
const pl = (number, word, plural = `${word}s`) =>
  [1, -1].includes(Number(number)) ? word : plural;

export const pluralize = (value, word, plural = `${word}s`) => {
  if (typeof value === 'object')
    return (number, wd) => _pluralize(number, wd, value[wd]);
  return pl(value, word, plural);
};
