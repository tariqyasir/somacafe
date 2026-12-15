import React from 'react';

import { Carousel } from '../../common/Carousel';
import { Modal } from '../../common/Modal';

export type PostModalImagesProps = {
  images: any[];
  activeIndex: number;
  isOpen: boolean;
  onClose: () => void;
};

export const PostModalImages = ({
  images,
  activeIndex,
  isOpen,
  onClose,
}: PostModalImagesProps) => {
  if (!images || images.length === 0) return null;

  return (
    <Modal isFull isOpen={isOpen} isAutoWidth onClose={onClose}>
      <Carousel index={activeIndex} onClose={onClose}>
        {images.map((item, index) => (
          <React.Fragment key={`media-${index}`}>
            <img
              className="max-h-full max-w-full select-none"
              src={item.src}
              alt="media"
            />
          </React.Fragment>
        ))}
      </Carousel>
    </Modal>
  );
};
