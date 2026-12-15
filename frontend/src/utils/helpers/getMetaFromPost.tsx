/* eslint-disable prefer-destructuring */
import Head from 'next/head';

import config from '@/utils/constants/config.constants';

import { isVideoType } from './isVideoType';
import { PostTypes } from '../constants/types/post.types';

export const getMetaFromPost = (data: PostTypes, host: string) => {
  // console.log('Posts data: ', data); i am working here
  const gallery = data?.gallery ? JSON.parse(data.gallery) : [];
  const links = JSON.parse(data?.links_meta);

  let description = data.post?.startsWith('http') ? '' : data.post;
  let title = data.user.displayName;

  let image = '';
  let type = '';

  let video = '';

  if (data.gif) {
    image = data.gif;
  }

  if (gallery.length > 0) {
    image = gallery[0].src;
  }

  if (links.length > 0 && links[0]) {
    if (links[0].mediaType) {
      const mediaType = links[0].mediaType;

      title += ` - ${links[0].title}`;

      if (links[0].description) {
        description += `\n${links[0].description}`;
      }

      if (mediaType) {
        type = mediaType;

        if (isVideoType(mediaType)) {
          video = links[0].url;
          image = links[0].image;
        } else {
          image = links[0].image;
        }
      }
    } else {
      type = 'vid/img';
      image = `//${host}/images/icon-maskable-512.png`;
      console.log('same image', image);
    }
  }

  if (image === '' && video === '') {
    type = 'vid/img';
    image = `//${host}/images/icon-maskable-512.png`;
  }

  return (
    <Head>
      <meta property="og:site_name" content={config.site_name} />
      <title>{title}</title>
      {type && <meta property="og:type" content={type} />}
      {title && <meta property="og:title" content={title} />}
      {description && (
        <meta
          property="og:description"
          content={description.replace(/<[^>]+>/g, '')}
        />
      )}
      {image && <meta property="og:image" content={image} />}
      {video && (
        <>
          <meta property="og:url" content={video} />
          <meta property="og:video:url" content={video} />
          <meta property="og:video:secure_url" content={video} />
        </>
      )}
    </Head>
  );
};
