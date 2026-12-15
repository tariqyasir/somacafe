import { NextSeo } from 'next-seo';
import { OpenGraphMedia } from 'next-seo/lib/types';

import config from '@/utils/constants/config.constants';

type Props = {
  title: string;
  description: string;
  canonical?: string;
  type?: string;
  images?: readonly OpenGraphMedia[] | undefined;
  video?: string;
};

export const Meta = (props: Props) => {
  return (
    <>
      <NextSeo
        title={props.title}
        description={props.description}
        canonical={props.canonical}
        openGraph={{
          title: props.title,
          description: props.description,
          url: props.canonical,
          locale: config.locale,
          site_name: config.site_name,
          images: props.images,
          type: props.type,
          videos: props.images,
          // videoUrl: props.video,
        }}
      />
    </>
  );
};
