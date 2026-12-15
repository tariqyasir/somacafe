import React, { useEffect, useRef, useState } from 'react';

import clsx from 'classnames';
import cntl from 'cntl';
import { useRouter } from 'next/router';
import { toast } from 'react-toastify';

import PlusIcon from '@/assets/icons/plus.svg';
import PrivacySVG_1 from '@/assets/icons/privacy-following.svg';
import PrivacySVG_2 from '@/assets/icons/privacy-mentioned.svg';
import PrivacySVG_0 from '@/assets/icons/privacy-world.svg';
import VideoIcon from '@/assets/icons/stream-info.svg';
import { Button } from '@/components/atoms/buttons/Button';
import { Input } from '@/components/atoms/forms/Input';
import { ProgressRingBar } from '@/components/molecules/editor/ProgressRingBar';
import { usePostActions, generateOriginVideoThumbnail } from '@/query/usePosts';
import { useSocketSubscribes } from '@/query/useSocket';
import { subscribeSocketEvent, unSubscribeSocketEvent } from '@/service/socket';
import paths from '@/utils/constants/paths.constants';
import { socketEventCode } from '@/utils/constants/socketEventCode.constants';
import { base64ToFile } from '@/utils/helpers/base64ToFile';

import { Modal } from '../../common/Modal';

export interface IEditPostModalVideoProps {
  className?: string;
  isModalOpen: boolean;
  onClose: () => void;
  originData: any;
}

const thumbStyles = cntl`
  h-[96px]
  w-full
  hover:border-primary
  rounded-lg
  cursor-pointer
  overflow-hidden
`;

const VideoModalHeader: React.FC = () => {
  return (
    <div className="flex gap-2 items-center p-3">
      <VideoIcon className="w-7" />
      <h1>Edit Video Post</h1>
    </div>
  );
};

const VideoComponent = ({ videoSrc }: { videoSrc: any }) => {
  return <video src={videoSrc} className="w-full h-full " />;
};
const MemoizedVideoComponent = React.memo(VideoComponent);

export const EditPostModalVideo: React.FC<IEditPostModalVideoProps> = ({
  className,
  isModalOpen,
  onClose,
  originData,
}) => {
  const [originImage, setOriginImage] = useState<string>('');
  const [streamTitle, setStreamTitle] = useState<string>('');
  const [streamDescription, setStreamDescription] = useState<string>('');
  const [selectedThumb, setSelectedThumb] = useState<number | null>(null);
  const [uploadedImage, setUploadedImage] = useState<any>(null);
  const [isPrivacyMenuOpen, setIsPrivacyMenuOpen] = useState<boolean>(false);
  const [videoThumnails, setVideoThumbsnail] = useState<string[]>([]);
  const [videoUploadProgress, setVideoUploadProgress] = useState<{
    stage: string | null;
    progress: number | null;
  }>({ stage: null, progress: null });
  const [originVideo, setOriginVideo] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [privacy, setPrivacy] = useState<number>(0);

  const socketSubscribes = useSocketSubscribes();

  const uploadImageRef = useRef<HTMLInputElement>(null);

  const { push } = useRouter();

  const { editPost } = usePostActions();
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

  useEffect(() => {
    return () => {
      unSubscribeSocketEvent(socketEventCode.SOCKET_VIDEO_UPLOAD_PROGRESS);
    };
  }, []);

  useEffect(() => {
    if (originData && originData.gallery) {
      const gallery = JSON.parse(originData.gallery);
      if (
        gallery &&
        gallery[0] &&
        gallery[0].fieldname === 'attachments[]' &&
        gallery[0].type.indexOf('image/') === -1 &&
        gallery[0].src &&
        isModalOpen
      ) {
        const linksMeta = JSON.parse(originData.links_meta);
        setStreamTitle(linksMeta[0].title);
        setStreamDescription(linksMeta[0].description);
        setOriginImage(linksMeta[0].image);
        setPrivacy(originData.privacy);
        setOriginVideo(gallery[0].src);
      }
    }
  }, [originData, isModalOpen]);

  useEffect(() => {
    if (originVideo && isModalOpen) {
      subscribeSocketEvent(
        socketEventCode.SOCKET_VIDEO_UPLOAD_PROGRESS,
        socketSubscribes.videoUploadProgress,
        setVideoUploadProgress
      );
      generateOriginVideoThumbnail(
        { src: originVideo },
        setVideoUploadProgress,
        setVideoThumbsnail
      ).catch(() => {
        toast(`Coudn't generate a thumbnail`, { type: 'error' });
      });
    }
  }, [originVideo, isModalOpen]);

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
          setSelectedThumb(0);
          setUploadedImage(uploadImageRef.current?.files[0]);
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
    }
    setUploadedImage(null);
    setStreamTitle('');
    setStreamDescription('');
    setPrivacy(0);
    setVideoThumbsnail([]);
    setSelectedThumb(null);
  };
  const handleSubmit = (e: any) => {
    e.preventDefault();
    let metaAttach = null;
    if (selectedThumb !== null) {
      if (selectedThumb === 0) {
        if (uploadedImage) metaAttach = uploadedImage;
      } else {
        metaAttach = base64ToFile(
          videoThumnails[selectedThumb - 1],
          'metaImage.png'
        );
      }
    }
    if (streamTitle === '' || streamTitle.length === 0) {
      toast('Title field is empty.', { type: 'error' });
    } else if (selectedThumb === null) {
      const values = {
        privacy,
        metaInfo: JSON.stringify({
          title: streamTitle,
          description: streamDescription,
        }),
        type: 'post',
        parentPostHash: originData.id,
      };
      setIsLoading(true);
      editPost.mutateAsync(values).then((data) => {
        setIsLoading(false);
        cleanForm();
        push(paths.home, undefined, { scroll: false });
        onClose();
        return data;
      });
    } else {
      const values = {
        privacy,
        metaInfo: JSON.stringify({
          title: streamTitle,
          description: streamDescription,
        }),
        metaAttach,
        type: 'post',
        parentPostHash: originData.id,
      };
      setIsLoading(true);
      editPost.mutateAsync(values).then((data) => {
        setIsLoading(false);
        cleanForm();
        push(paths.home, undefined, { scroll: false });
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
      header={<VideoModalHeader />}
      maxWidth={960}
    >
      <form className="flex flex-col gap-8">
        <div className="grid grid-cols-1 md:grid-cols-2  gap-12">
          <div className="flex flex-col gap-8">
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
                    selectedThumb === 0 || selectedThumb === null
                      ? 'border-primary border-4'
                      : 'border border-white-darken-2',
                    videoThumnails.length > 0 || videoUploadProgress.progress
                      ? 'md:col-span-1'
                      : 'md:col-span-4',
                    thumbStyles
                  )}
                >
                  <div className="w-full">
                    <label className="w-full flex flex-row md:flex-col items-center cursor-pointer justify-center gap-2">
                      {uploadedImage ? (
                        <img
                          src={URL.createObjectURL(uploadedImage)}
                          alt="upload image"
                          className={clsx('w-full h-full')}
                        />
                      ) : (
                        <>
                          <img
                            src={originImage}
                            alt="upload image"
                            className={clsx('w-full h-full')}
                          />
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
                {videoUploadProgress.progress ? (
                  <>
                    <div></div>
                    <div className="text-xs flex justify-center">
                      <ProgressRingBar
                        textLabel={String(videoUploadProgress.stage)}
                        progress={videoUploadProgress.progress}
                        radius={47}
                        stroke={5}
                      />
                    </div>
                  </>
                ) : (
                  videoThumnails.map((thumbnail, index) => (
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
                          alt="camera image"
                          className="w-auto h-full"
                        />
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-6 pointer-events-none">
            <div className="border-0 md:border-2 border-gray-300 rounded-xl flex w-full justify-center items-center h-full overflow-hidden">
              <label className="flex flex-col gap-6 items-center pointer-events-auto cursor-pointer w-full">
                {originVideo && (
                  <div className="w-full h-full max-h-[250px] bg-black">
                    <MemoizedVideoComponent videoSrc={originVideo} />
                  </div>
                )}
              </label>
            </div>
            <div>
              <label className="block mb-8">Who can reply?</label>
              <h1 className="text-xs py-2">
                Choose who can reply to this stream. Anyone mentioned can alwasy
                reply.
              </h1>
              <div className="w-full relative pointer-events-auto">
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
                      className="w-full p-2 cursor-pointer hover:bg-gray-300 rounded-md text-black"
                      onClick={() => handlePrivacySelect(option.value)}
                    >
                      {option.label}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="w-full flex flex-col-reverse md:flex-row gap-6">
          <Button
            className="!rounded-lg bg-primary/0 hover:!bg-primary/0 border border-current text-current "
            type="button"
            onClick={onClose}
          >
            Cancel
          </Button>
          <Button
            className="!rounded-lg bg-primary text-white flex gap-2"
            type="button"
            onClick={handleSubmit}
            isLoading={isLoading}
          >
            <PlusIcon className="w-16 block md:hidden" />
            Save
          </Button>
        </div>
      </form>
    </Modal>
  );
};
