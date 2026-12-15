export const isValidSearch = (value: string) => {
  if (typeof value !== 'string') return false;
  const scriptRegex = /^[^<>]+$/;
  const maxLengthRegex = /^[^<>]{3,100}$/;
  const minLengthRegex = /((?:\w.*){3})/;

  return (
    scriptRegex.test(value) &&
    maxLengthRegex.test(value) &&
    minLengthRegex.test(value)
  );
};
