import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch';

import { isVideoType } from '@/utils/helpers/isVideoType';
import { stopPrevent } from '@/utils/helpers/preventClick';

import { Modal } from '../../common/Modal';

export type PostModalImageProps = {
  image?: any;
  isOpen: boolean;
  onClose: () => void;
};

export const PostModalImage = ({
  image,
  isOpen,
  onClose,
}: PostModalImageProps) => {
  if (!image || isVideoType(image.type)) return null;
  return (
    <Modal isFull isOpen={isOpen} isAutoWidth onClose={onClose}>
      <div
        onClick={onClose}
        className="flex justify-center items-center h-[var(--app-height)] cursor-zoom-out"
      >
        <TransformWrapper
          maxScale={3}
          panning={{
            velocityDisabled: true,
          }}
        >
          <div onClick={stopPrevent} className="cursor-default">
            <TransformComponent wrapperClass="!overflow-visible">
              <img
                className="max-h-[var(--app-height)] max-w-full select-none"
                src={image.src}
                alt="media"
              />
            </TransformComponent>
          </div>
        </TransformWrapper>
      </div>
    </Modal>
  );
};
