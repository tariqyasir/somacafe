import { ReactNode, useState } from 'react';

import classNames from 'classnames';
import cntl from 'cntl';

import { ButtonUpload } from '@/components/atoms/buttons/ButtonUpload';

import { ImageCrop } from '../../common/ImageCrop';
import { Modal, useModal } from '../../common/Modal';

export type ProfileImagesProps = {
  className?: string;
  children?: string | ReactNode;
  backgroundImage: string | undefined;
  avatarImage: string | undefined;
  setFieldValue?: any;
  isSpacing?: boolean;
};

const rootStyles = cntl`
  profile-images
  flex
  flex-row
  w-full
  relative
  h-[200px]
`;

export const ProfileImages = ({
  className,
  setFieldValue,
  backgroundImage,
  avatarImage,
  isSpacing,
}: ProfileImagesProps) => {
  const {
    isOpen: isOpenModalCropImage,
    closeModal: closeModalCropImage,
    openModal: openModalCropImage,
  } = useModal();
  const {
    isOpen: isOpenModalCropBg,
    closeModal: closeModalCropBg,
    openModal: openModalCropBg,
  } = useModal();

  const [bg, setBg] = useState('');
  const [image, setImage] = useState('');

  return (
    <div
      className={classNames(rootStyles, { 'mb-[74px]': isSpacing }, className)}
    >
      <div className="w-full h-full absolute left-0 top-0 flex items-center justify-center">
        {setFieldValue && (
          <ButtonUpload
            id="background"
            onChange={(base64Data) => {
              setBg(base64Data);
              openModalCropBg();
            }}
          />
        )}
      </div>
      <img
        className="h-full w-full object-cover lg:rounded-t-lg aspect-video"
        src={backgroundImage || '/assets/images/background-placeholder.jpg'}
        alt="head"
      />

      <div className="absolute w-[100px] h-[100px] bottom-0 left-[24px] rounded-full border translate-y-[50%] border-white dark:border-dark">
        <div className="w-full h-full absolute left-0 top-0 flex items-center justify-center">
          {setFieldValue && (
            <ButtonUpload
              id="profile"
              onChange={(base64Data) => {
                setImage(base64Data);
                openModalCropImage();
              }}
            />
          )}
        </div>
        <img
          className="w-full h-full rounded-full object-cover"
          src={avatarImage || '/assets/images/profile.jpg'}
          alt="avatar"
        />

        <Modal isOpen={isOpenModalCropImage} onClose={closeModalCropImage}>
          <ImageCrop
            onSave={(img) => {
              setFieldValue('raw_ava_src', img);
              closeModalCropImage();
            }}
            imgSrc={image}
          />
        </Modal>

        <Modal isOpen={isOpenModalCropBg} onClose={closeModalCropBg}>
          <ImageCrop
            onSave={(img) => {
              setFieldValue('raw_profile_background', img);
              closeModalCropBg();
            }}
            aspect={16 / 9}
            imgSrc={bg}
          />
        </Modal>
      </div>
    </div>
  );
};
