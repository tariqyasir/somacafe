export const isVideoType = (type: string) => {
  if (!type) return null;

  return type.includes('video') || type.includes('stream');
};
