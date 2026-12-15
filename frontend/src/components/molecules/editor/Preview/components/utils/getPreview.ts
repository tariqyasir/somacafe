// @ts-nocheck
// import { fetchURLMetadata } from '@/mockup/fetchMetadata';
import API from '@/service/api';

const imageURL = /(https?:\/\/.*\.(?:png|jpg))/i;
const detectURL =
  /(https?:\/\/(?:www\.|(?!www))[a-zA-Z0-9][a-zA-Z0-9-]+[a-zA-Z0-9]\.[^\s]{2,}|www\.[a-zA-Z0-9][a-zA-Z0-9-]+[a-zA-Z0-9]\.[^\s]{2,}|https?:\/\/(?:www\.|(?!www))[a-zA-Z0-9]+\.[^\s]{2,}|www\.[a-zA-Z0-9]+\.[^\s]{2,})/gi;
const cacheURLs = {};
export async function getPreview(plainText) {
  const image = plainText?.match(imageURL);
  const urlsList = plainText?.match(detectURL);
  // picking the first url only
  const previewURL = urlsList?.slice(-1)[0];
  const imageFirstURL = image?.slice(-1)[0];

  if (!previewURL) return null;

  if (imageFirstURL) {
    return new Promise((resolve) => {
      resolve(imageFirstURL);
    });
  }
  if (!cacheURLs[previewURL]) {
    if (imageFirstURL) {
      cacheURLs[imageFirstURL] = new Promise((resolve) => {
        resolve(imageFirstURL);
      });
    } else {
      cacheURLs[previewURL] = await API.get(
        `post/v2/meta-links?url=${previewURL}`
      ).then((response) =>
        typeof response.data.meta === 'string'
          ? JSON.parse(response.data.meta)
          : response.data.meta
      );
    }
  }

  if (imageFirstURL) return cacheURLs[imageFirstURL];
  return cacheURLs[previewURL];
}
