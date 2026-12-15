import { ReactNode } from 'react';

import classNames from 'classnames';
import cntl from 'cntl';

import { parseHTML } from '@/utils/helpers/parseHTML.helpers';
import { stopPrevent } from '@/utils/helpers/preventClick';

import { useModal } from '../../common/Modal';
import { PostImageGrid } from '../PostImageGrid';
import { PostModalImage } from '../PostModalImage';
import { PostURLPreview } from '../PostURLPreview';
// const IMAGE_REGEX = /\.(gif|jpe?g|tiff?|png|webp|bmp)$/i;
// const VIDEO_REGEX = /\.(mov|mp4|avi)$/i;

export type PostContentProps = {
  className?: string;
  children?: string | ReactNode;
  gif?: string | null;
  gallery?: string | null;
  post?: string;
  meta?: string;
  id?: string;
};

const rootStyles = cntl`
  post-content
  space-y-[16px]
`;

export const PostContent = ({
  className,
  post,
  gallery,
  gif,
  meta,
  id,
}: PostContentProps) => {
  const images = gallery ? JSON.parse(gallery) : [];
  const { isOpen, closeModal, openModal } = useModal(false);
  return (
    <div className={classNames(rootStyles, className)}>
      {post && <div className="parsed-content">{parseHTML(post, meta)}</div>}
      {gif && (
        <>
          <div className="text-center">
            <div
              className="relative m-auto inline-block"
              onClick={(e) => stopPrevent(e, openModal)}
            >
              <img
                src={gif}
                className="select-none rounded-xl max-h-[200px] cursor-zoom-in"
                alt="GIF"
              />
              <div className="absolute bottom-[4px] left-[4px] dark:bg-dark/50 bg-gray-100/50 px-[8px] py-[4px] rounded-xl text-[10px]">
                GIF
              </div>
            </div>
          </div>
          <PostModalImage
            isOpen={isOpen}
            image={{
              type: 'image',
              src: gif,
            }}
            onClose={closeModal}
          />
        </>
      )}
      {images?.length > 0 && (
        <PostImageGrid images={images} meta={meta} id={id} />
      )}
      {meta && (
        <div className="space-y-8">
          {JSON.parse(meta).map((item: any, index: number) => {
            const jsonItem = typeof item === 'string' ? JSON.parse(item) : item;
            return (
              <div key={index}>
                <PostURLPreview {...jsonItem} />
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
