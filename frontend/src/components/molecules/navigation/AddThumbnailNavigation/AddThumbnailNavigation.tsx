import { useState, useEffect, useRef } from 'react';

import clsx from 'classnames';
import cntl from 'cntl';
import { toast } from 'react-toastify';

import IconAddThumbnail from '@/assets/icons/add-thumbnail.svg';
import PlusIcon from '@/assets/icons/plus.svg';
import { Button } from '@/components/atoms/buttons/Button';
import { usePostActions } from '@/query/usePosts';
import { base64ToFile } from '@/utils/helpers/base64ToFile';

import { Modal } from '../../common/Modal';

export interface IAddThumbnailNavigationProps {
  className?: string;
  isOpen: boolean;
  streamId: string | null;
  handleClose: () => void;
  fetchCurrentImage: () => any;
}
const thumbStyles = cntl`
  h-[72px]
  w-full
  border
  border-white-darken-2
  hover:border-primary
  rounded-lg
  cursor-pointer
  overflow-hidden
  flex
  justify-center
  items-center
`;
export const AddThumbnailNavigation: React.FC<IAddThumbnailNavigationProps> = ({
  className,
  isOpen,
  streamId,
  handleClose,
  fetchCurrentImage,
}) => {
  const [camerImage, setCameraImage] = useState(null);
  const [selectedThumb, setSelectedThumb] = useState<number | null>(null);
  const [streamThumnails, setStreamThumbsnail] = useState<string[]>([]);
  const [uploadedImage, setUploadedImage] = useState<any>(null);
  const uploadImageRef = useRef<HTMLInputElement>(null);
  const { updateLinkMeta } = usePostActions();

  useEffect(() => {
    if (isOpen) {
      setCameraImage(fetchCurrentImage());
    }
  }, [isOpen]);

  useEffect(() => {
    if (camerImage) {
      setStreamThumbsnail([camerImage, camerImage, camerImage]);
    }
  }, [camerImage]);

  const handleImageUpload = () => {
    if (uploadImageRef.current && uploadImageRef.current.files)
      if (uploadImageRef.current?.files[0]) {
        if (uploadImageRef.current?.files[0].size > 2000000)
          toast('File is too big.', { type: 'error' });
        else {
          setUploadedImage(uploadImageRef.current?.files[0]);
          setSelectedThumb(0);
        }
      }
  };
  const handleSelectThumbs = (id: number) => {
    setSelectedThumb(id);
  };

  const AddThumbnailNavigationHeader: React.FC = () => {
    return (
      <div className="flex gap-2 items-center p-3">
        <IconAddThumbnail className="w-7 text-primary " />
        <h1 className="font-bold">Add Thumbnail</h1>
      </div>
    );
  };

  const cleanForm = () => {
    if (uploadImageRef.current) {
      uploadImageRef.current.value = '';
      uploadImageRef.current.type = 'text';
      uploadImageRef.current.type = 'file';
      setUploadedImage(null);
    }
    setCameraImage(null);
    setStreamThumbsnail([]);
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();
    let metaAttach = null;
    if (selectedThumb !== null) {
      if (selectedThumb === 0) metaAttach = uploadedImage;
      else {
        metaAttach = base64ToFile(
          streamThumnails[selectedThumb - 1],
          'metaImage.png'
        );
      }
    }
    if (metaAttach === null) {
      toast('Please choose thumbnail', { type: 'error' });
    } else {
      const values = {
        attachment: metaAttach,
        streamId,
      };
      updateLinkMeta.mutateAsync(values).then((data) => {
        cleanForm();
        handleClose();
        return data;
      });
    }
  };
  return (
    <Modal
      className={clsx(className)}
      isOpen={isOpen}
      onClose={handleClose}
      maxWidth={650}
      header={<AddThumbnailNavigationHeader />}
    >
      <div className="flex flex-col gap-5 pb-5 border-b border-[#EBEBEB]/50">
        {streamThumnails?.map((thumbnail, index) => (
          <div
            key={index + 1}
            className={clsx(
              selectedThumb === index + 1 && 'border-primary border-4',
              thumbStyles
            )}
            onClick={() => handleSelectThumbs(index + 1)}
          >
            {thumbnail && (
              <img src={thumbnail} alt="thumbnail image" className="w-full" />
            )}
          </div>
        ))}
        <div
          className={clsx(
            'rounded-md overflow-hidden',
            selectedThumb === 0 && 'border-primary border-4 '
          )}
        >
          <label className="w-full flex bg-primary h-[72px] items-center cursor-pointer justify-center gap-2">
            {uploadedImage ? (
              <img
                src={URL.createObjectURL(uploadedImage)}
                alt="upload image"
                className="w-full"
              />
            ) : (
              <>
                <PlusIcon className="w-5 text-white" />
                <div className="text-lg">Custom Thumbnail (2Mb or less)</div>
              </>
            )}

            <input
              type="file"
              id="imagepicker"
              accept="image/png, image/gif, image/jpeg"
              hidden
              onChange={handleImageUpload}
              ref={uploadImageRef}
            />
          </label>
        </div>
      </div>
      <div className="w-full flex flex-col gap-5 pt-5">
        <Button
          className="!rounded-lg bg-primary text-white "
          onClick={handleSubmit}
        >
          Save Info
        </Button>
        <Button
          className="!rounded-lg bg-primary/0 hover:!bg-primary/0 border border-current text-current "
          onClick={handleClose}
        >
          Cancel
        </Button>
      </div>
    </Modal>
  );
};
