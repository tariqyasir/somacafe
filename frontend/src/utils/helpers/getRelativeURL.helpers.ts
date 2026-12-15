export const getRelativeURL = (absoluteURL: string) => {
  const url = new URL(absoluteURL);
  const rel = url.toString().substring(url.origin.length);

  return rel;
};
