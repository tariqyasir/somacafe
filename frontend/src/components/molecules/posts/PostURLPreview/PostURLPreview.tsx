import classNames from 'classnames';
import cntl from 'cntl';
import { useRouter } from 'next/router';

import { getRelativeURL } from '@/utils/helpers/getRelativeURL.helpers';
import { parseHTML } from '@/utils/helpers/parseHTML.helpers';

export type PostURLPreviewProps = {
  className?: string;
  description: string;
  image: string;
  mediaType: string;
  title: string;
  url: string;
  website: string;
  videoUrl: string;
};

const rootStyles = cntl`
post-u-r-l-preview
rounded-xl
block
w-full
space-y-8
transition-colors
`;

export const PostURLPreview = ({
  className,
  description,
  image,
  title,
  url,
  videoUrl,
  website,
}: PostURLPreviewProps) => {
  const { push } = useRouter();

  if (!website && !videoUrl && !title && !image && !description) return null;

  return (
    <a
      href={url}
      onClick={(e: any) => {
        e.preventDefault();
        e.stopPropagation();

        if (url?.startsWith(window.location.origin)) {
          push(getRelativeURL(url));
        } else {
          window.open(url, '_blank');
        }
      }}
      className={classNames(rootStyles, className)}
      rel="noreferrer"
    >
      {videoUrl ? (
        <iframe
          className="w-full rounded-t-xl aspect-video"
          src={
            website === 'Dailymotion' ? `${videoUrl.slice(0, -1)}0` : videoUrl
          }
          title={title}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      ) : (
        <>
          {image &&
            image?.indexOf(`${process.env.NEXT_PUBLIC_API_URL}/uploads`) ===
              -1 && (
              <img className="w-full rounded-t-xl" src={image} alt="image" />
            )}
        </>
      )}
      <div className="px-[16px] py-[8px]">
        <div className="text-dark-50 dark:text-white-50 mb-[4px]">
          {website}
        </div>
        <div className="font-bold text-[14px]">{title}</div>
        <div className="text-[12px]">{parseHTML(description)}</div>
      </div>
    </a>
  );
};
