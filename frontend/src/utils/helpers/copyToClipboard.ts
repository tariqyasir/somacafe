export const copyToClipboard = (string: string) => {
  // const element = document.createElement('textarea');
  // element.value = string;
  // element.setAttribute('readonly', '');
  // element.style.position = 'absolute';
  // element.style.left = '-9999px';
  // document.body.append(element);
  // element.select();
  // document.execCommand('copy');
  // element.remove();
  navigator.clipboard.writeText(string.trim().replace(' ', ''));
};
