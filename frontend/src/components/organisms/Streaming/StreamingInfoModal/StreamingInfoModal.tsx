import React, { useEffect, useRef, useState } from 'react';

import clsx from 'classnames';
import cntl from 'cntl';
import { useRouter } from 'next/router';
import { toast } from 'react-toastify';

import PlusIcon from '@/assets/icons/plus.svg';
import PrivacySVG_1 from '@/assets/icons/privacy-following.svg';
import PrivacySVG_2 from '@/assets/icons/privacy-mentioned.svg';
import PrivacySVG_0 from '@/assets/icons/privacy-world.svg';
import StreamInfoIcon from '@/assets/icons/stream-info.svg';
import { Button } from '@/components/atoms/buttons/Button';
import { Input } from '@/components/atoms/forms/Input';
import { Modal } from '@/components/molecules/common/Modal';
import { usePostActions } from '@/query/usePosts';
import { base64ToFile } from '@/utils/helpers/base64ToFile';

export interface IStreamingInfoModalProps {
  className?: string;
  isModalOpen: boolean;
  streamId: string | null;
  onClose: () => void;
  fetchCurrentImage: () => any;
  setTitle: (value: string) => void;
}

const InfoModalHeader: React.FC = () => {
  return (
    <div className="flex gap-2 items-center p-3">
      <StreamInfoIcon className="w-7" />
      <h1>Stream Information</h1>
    </div>
  );
};

const thumbStyles = cntl`
  h-[96px]
  w-full
  hover:border-primary
  rounded-lg
  cursor-pointer
  overflow-hidden
`;

export const StreamingInfoModal: React.FC<IStreamingInfoModalProps> = ({
  className,
  isModalOpen,
  streamId,
  onClose,
  fetchCurrentImage,
  setTitle,
}) => {
  const router = useRouter();
  const isHost = !router.query['stream-id'];
  const [streamTitle, setStreamTitle] = useState<string>('');
  const [streamDescription, setStreamDescription] = useState<string>('');
  const [selectedThumb, setSelectedThumb] = useState<number | null>(null);
  const [uploadedImage, setUploadedImage] = useState<any>(null);
  const [isPrivacyMenuOpen, setIsPrivacyMenuOpen] = useState<boolean>(false);
  const [privacy, setPrivacy] = useState<number>(0);
  const [camerImage, setCameraImage] = useState(null);
  const [streamThumnails, setStreamThumbsnail] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const privacyOptions = [
    {
      value: 0,
      label: (
        <h1 className="text-xs flex gap-4">
          <PrivacySVG_0 className="fill-primary w-16" />
          Everyone
        </h1>
      ),
    },
    {
      value: 1,
      label: (
        <h1 className="text-xs flex gap-4">
          <PrivacySVG_1 className="fill-primary w-16" />
          People you follow
        </h1>
      ),
    },
    {
      value: 2,
      label: (
        <h1 className="text-xs flex gap-4">
          <PrivacySVG_2 className="fill-primary w-16" />
          Only people you mention
        </h1>
      ),
    },
  ];
  const uploadImageRef = useRef<HTMLInputElement>(null);

  const { updateLinkMeta } = usePostActions();
  useEffect(() => {
    if (isModalOpen && isHost) {
      setCameraImage(fetchCurrentImage());
    }
  }, [isModalOpen, isHost]);

  useEffect(() => {
    if (camerImage) {
      setStreamThumbsnail([camerImage, camerImage, camerImage]);
    }
  }, [camerImage]);

  const handleChangeTitle = (e: any) => {
    setStreamTitle(e.target.value);
  };
  const handleChangeDescription = (e: any) => {
    setStreamDescription(e.target.value);
  };
  const handleSelectThumbs = (id: number) => {
    setSelectedThumb(id);
  };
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
  const handlePrivacySelect = (value: number) => {
    setPrivacy(value);
    setIsPrivacyMenuOpen(false);
  };
  const togglePrivacyModal = () => {
    setIsPrivacyMenuOpen((prev) => !prev);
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
    if (streamTitle === '' || streamTitle.length === 0) {
      toast('Title is empty.', { type: 'error' });
    } else if (metaAttach === null) {
      toast('Please choose thumbnail', { type: 'error' });
    } else {
      const values = {
        title: streamTitle,
        description: streamDescription,
        privacy,
        attachment: metaAttach,
        streamId,
      };
      setIsLoading(true);
      updateLinkMeta.mutateAsync(values).then((data) => {
        setIsLoading(false);
        setTitle(streamTitle);
        cleanForm();
        onClose();
        return data;
      });
    }
  };
  return (
    <Modal
      className={className}
      isOpen={isModalOpen}
      onClose={onClose}
      header={<InfoModalHeader />}
      maxWidth={650}
    >
      <form className="flex flex-col gap-8">
        <Input
          label="Title (Required)"
          id="stream-title"
          value={streamTitle}
          onChange={handleChangeTitle}
          className="!rounded-md w-full"
          placeholder="Title"
          isRequired
        />
        <Input
          label="Description"
          id="stream-description"
          value={streamDescription}
          onChange={handleChangeDescription}
          className="!rounded-md w-full"
          placeholder="Description"
          textarea
        />
        <div>
          <label className="block mb-8">Thumbnail</label>
          <div className="grid grid-cols-3 md:grid-cols-4 gap-2 w-full">
            <div
              className={clsx(
                'flex w-full justify-center items-center col-span-3',
                selectedThumb === 0
                  ? 'border-primary border-4'
                  : 'border border-white-darken-2',
                'flex justify-center items-center bg-black',
                streamThumnails.length > 0 ? 'md:col-span-1' : 'md:col-span-4',
                thumbStyles
              )}
            >
              <div className="w-full">
                <label className="w-full flex flex-row md:flex-col items-center cursor-pointer justify-center gap-2">
                  {uploadedImage ? (
                    <img
                      src={URL.createObjectURL(uploadedImage)}
                      alt="upload image"
                      className="w-full h-full"
                    />
                  ) : (
                    <>
                      <PlusIcon className="w-5 text-primary" />
                      <div className="text-lg block md:hidden">
                        Custom Thumbnail (2Mb or less)
                      </div>
                      <div
                        className={clsx(
                          'hidden md:flex ',
                          streamThumnails.length > 0
                            ? 'flex-col text-[10px]'
                            : 'flex-row gap-1 text-sm'
                        )}
                      >
                        <div className="text-center">Custom Thumbnail</div>
                        <div className="text-center">(2Mb or less)</div>
                      </div>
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
            {streamThumnails?.map((thumbnail, index) => (
              <div
                key={index + 1}
                className={clsx(
                  selectedThumb === index + 1
                    ? 'border-primary border-4'
                    : 'border border-white-darken-2',
                  'flex justify-center items-center bg-black',
                  thumbStyles
                )}
                onClick={() => handleSelectThumbs(index + 1)}
              >
                {thumbnail && (
                  <img
                    src={thumbnail}
                    alt="thumbnail image"
                    className="w-full h-full"
                  />
                )}
              </div>
            ))}
          </div>
        </div>
        <div>
          <label className="block mb-8">Who can reply?</label>
          <h1 className="text-xs py-2">
            Choose who can reply to this stream. Anyone mentioned can alwasy
            reply.
          </h1>
          <div className="w-full relative">
            <button
              id="dropdownDelayButton"
              className="w-full p-3 mb-6 text-sm text-gray-900 border border-gray-300 rounded-xl bg-gray-50 focus:outline-none flex justify-between items-center"
              type="button"
              onClick={togglePrivacyModal}
            >
              {privacyOptions[privacy]?.label}
              <svg
                className="w-2.5 h-2.5 ms-3 text-primary"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 10 6"
                fill="none"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="m1 1 4 4 4-4"
                />
              </svg>
            </button>

            <div
              id="dropdownDelay"
              className={clsx(
                'absolute rounded-md bg-white w-full border border-gray-300 top-[42px]',
                !isPrivacyMenuOpen && 'hidden'
              )}
            >
              {privacyOptions.map((option, index) => (
                <div
                  key={index}
                  className="w-full p-2 cursor-pointer text-black hover:bg-gray-300 rounded-md"
                  onClick={() => handlePrivacySelect(option.value)}
                >
                  {option.label}
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="w-full flex flex-col-reverse md:flex-row gap-6">
          <Button
            className="!rounded-lg bg-primary/0 hover:!bg-primary/0 border border-current text-current "
            onClick={onClose}
          >
            Cancel
          </Button>
          <Button
            className="!rounded-lg bg-primary text-white "
            onClick={handleSubmit}
            isLoading={isLoading}
          >
            Save Info
          </Button>
        </div>
      </form>
    </Modal>
  );
};
