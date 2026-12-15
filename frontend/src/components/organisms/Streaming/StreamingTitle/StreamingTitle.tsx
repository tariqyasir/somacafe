import React, { useEffect, useState } from 'react';

import classNames from 'classnames';
import cntl from 'cntl';
import { useRouter } from 'next/router';

import EditIcon from '@/assets/icons/edit.svg';
import { Button } from '@/components/atoms/buttons/Button';
import { useStream } from '@/query/usePosts';
import { useProfile } from '@/query/useProfile';

import { StreamingInfoModal } from '../StreamingInfoModal';

export type StreamingTitleProps = {
  className?: string;
  streamId: string | null;
  fetchCurrentImage: () => any;
};

const rootStyles = cntl`
  studio-center-panel
`;

export const StreamingTitle = ({
  className,
  streamId,
  fetchCurrentImage,
}: StreamingTitleProps) => {
  const { data } = useProfile(true);
  const { query } = useRouter();
  const { getStreamInfo } = useStream();
  const [isInfoModalOpen, setIsInfoModalOpen] = useState<boolean>(false);
  const [title, setTitle] = useState<string>('');

  const isHost = !query['stream-id'];

  const handleInfoModalOpen = () => {
    setIsInfoModalOpen(true);
  };
  const handleInfoModalClose = () => {
    setIsInfoModalOpen(false);
  };

  useEffect(() => {
    if (streamId) {
      getStreamInfo.mutateAsync(streamId).then((res) => {
        console.log('asdf');
        console.log(res);
      });
    }
  }, []);

  return (
    <div className={classNames(rootStyles, className, 'w-full')}>
      <div className={classNames('flex items-center gap-2 text-white')}>
        {
          <div
            className={classNames(
              'flex items-center gap-8',
              'text-white rounded-xl'
            )}
          >
            {title || `@${data?.username} is Live`}
          </div>
        }
        {isHost && (
          <Button
            iconAfter={<EditIcon />}
            className="!rounded-lg"
            size="xs"
            onClick={handleInfoModalOpen}
          ></Button>
        )}
      </div>
      <StreamingInfoModal
        isModalOpen={isInfoModalOpen}
        onClose={handleInfoModalClose}
        fetchCurrentImage={fetchCurrentImage}
        streamId={streamId}
        setTitle={setTitle}
      />
    </div>
  );
};
