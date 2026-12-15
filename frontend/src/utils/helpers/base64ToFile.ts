export const base64ToFile = (base64Data: any, fileName: string) => {
  const byteCharacters = window.atob(
    base64Data.replace(/^data:image\/(png|jpeg|jpg|webp);base64,/, '')
  ); // Decode base64 data
  const byteArrays = [];

  for (let offset = 0; offset < byteCharacters.length; offset += 512) {
    const slice = byteCharacters.slice(offset, offset + 512);
    const byteNumbers = new Array(slice.length);

    for (let i = 0; i < slice.length; i += 1) {
      byteNumbers[i] = slice.charCodeAt(i);
    }

    const byteArray = new Uint8Array(byteNumbers);
    byteArrays.push(byteArray);
  }

  const blob = new Blob(byteArrays, { type: 'image/png' }); // Specify the image type

  return new File([blob], fileName, { type: 'image/png' }); // Create a new File object
};
