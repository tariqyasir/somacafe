import { useContext, useEffect, useRef, useState } from 'react';

import classNames from 'classnames';
import cntl from 'cntl';

import IconClose from '@/assets/icons/close-circle.svg';
import IconPlay from '@/assets/icons/play.svg';
import { ButtonIcon } from '@/components/atoms/buttons/ButtonIcon';
import VideoContext from '@/utils/context/videoContext';
import { isVideoType } from '@/utils/helpers/isVideoType';
import { stopPrevent } from '@/utils/helpers/preventClick';

import { useModal } from '../../common/Modal';
import { PostModalImage } from '../PostModalImage';
import { PostModalImages } from '../PostModalImages';

export type PostImageGridProps = {
  className?: string;
  images: ImageTypes[];
  onRemove?: (index: number) => void;
  meta?: string;
  id?: string;
};

type ImageTypes = {
  src: string;
  type: string;
};

const rootStyles = cntl`
  post-image-grid
  gap-x-[8px]
  gap-y-[4px]
  w-full
  items-start
  justify-center
`;

const Video = ({
  src,
  isSingle,
  meta,
  id,
}: {
  src: string;
  isSingle: boolean;
  meta?: string | undefined;
  id?: string;
}) => {
  const [controls, setControls] = useState(false);

  const metaData = meta ? JSON.parse(meta) : {};
  const videoContext = useContext(VideoContext);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleVideoPlay = () => {
    setControls(true);
    videoContext.setPlayingVideoId(id);
  };

  useEffect(() => {
    if (videoRef.current && id !== videoContext.playingVideoId)
      videoRef.current.pause();
  }, [videoContext.playingVideoId]);

  return (
    <div
      onClick={handleVideoPlay}
      className={classNames(
        'rounded-xl p-[8px] bg-blackblack w-full aspect-video flex items-center justify-center relative',
        !isSingle && 'max-h-[200px]'
      )}
    >
      {!controls ? (
        <div
          className={classNames(
            'w-full rounded-xl flex items-center justify-center relative overflow-hidden',
            isSingle && 'h-[300px]'
          )}
        >
          {metaData[0]?.image && (
            <img
              src={metaData[0].image}
              alt="video thumbnail"
              className="absolute w-full "
            />
          )}
          <div className="w-[50px] h-[50px] rounded-full bg-primary/90 relative flex justify-center items-center">
            <IconPlay className="ml-[4px] fill-current text-white w-[24px] h-[24px]" />
          </div>
        </div>
      ) : (
        <video
          autoPlay
          onLoadedData={(e) => {
            // @ts-ignore
            e.target.play();
          }}
          ref={videoRef}
          className="w-full rounded-xl"
          controls={controls}
          onPlay={() => videoContext.setPlayingVideoId(id)}
        >
          <source src={src} id="video_here" />
          Your browser does not support HTML5 video.
        </video>
      )}
    </div>
  );
};

export const PostImageGrid = ({
  className,
  images,
  onRemove,
  meta,
  id,
}: PostImageGridProps) => {
  // const [currentImage, setCurrentImage] = useState('null');
  const { isOpen, closeModal, openModal } = useModal(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const imagesMedia = images?.filter((item) => !isVideoType(item?.type));

  if (!images) return null;

  return (
    <div
      onClick={stopPrevent}
      className={classNames(
        rootStyles,
        { 'grid-cols-2 grid': images.length > 1 },
        className
      )}
    >
      {images.map((item, index) => (
        <div
          onClick={() => {
            if (images.length > 1) {
              setActiveIndex(index);
            }
          }}
          key={`media-${index}-${images.length}`}
          className={classNames('relative flex items-center', {
            'first:row-start-1 first:row-end-3': images.length === 3,
            'last:col-start-1 last:col-end-3':
              images.length % 2 !== 0 && images.length !== 1,
          })}
        >
          {onRemove && (
            <ButtonIcon
              className="absolute top-[8px] right-[8px] z-10"
              icon={<IconClose />}
              onClick={(e: any) => {
                e.stopPropagation();
                onRemove(index);
              }}
            />
          )}
          {isVideoType(item?.type) ? (
            <Video
              isSingle={images.length === 1}
              src={item.src}
              meta={meta}
              id={id}
            />
          ) : (
            <img
              onClick={openModal}
              className={classNames(
                'rounded-xl object-cover bg-gray-200 w-full  cursor-zoom-in',

                images.length !== 1 && 'max-h-[200px] aspect-video'
              )}
              src={item.src}
              alt="media"
            />
          )}
        </div>
      ))}

      {imagesMedia.length > 1 ? (
        <PostModalImages
          activeIndex={activeIndex}
          images={imagesMedia}
          isOpen={isOpen}
          onClose={closeModal}
        />
      ) : (
        <PostModalImage
          image={images[0]}
          isOpen={isOpen}
          onClose={closeModal}
        />
      )}
    </div>
  );
};
