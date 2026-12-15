import React, { useState } from 'react';

import clsx from 'classnames';

import IconLiveChat from '@/assets/icons/livechat.svg';
import IconSettingSideBarExit from '@/assets/icons/settings.svg';
import IconSoundBar from '@/assets/icons/sound.svg';
import IconVoice from '@/assets/icons/volume.svg';
import { Button } from '@/components/atoms/buttons/Button';
import { Checkbox } from '@/components/atoms/forms/Checkbox';
import { StreamControlsData } from '@/utils/constants/types/streamControlsData.types';

import { Modal } from '../../common/Modal';
import { VolumeRangeBar } from '../../rangebar/RangeBar';

export type StreamingSettingNavigationProps = {
  className?: string;
  isOpen: boolean;
  handleClose: () => void;
  streamControlsData: StreamControlsData;
};

export const StreamingSettingNavigation = ({
  className,
  isOpen,
  handleClose,
  streamControlsData,
}: StreamingSettingNavigationProps) => {
  const [liveChatStatus, setLiveChatStatus] = useState<string>('show');

  const toggleVoiceMute = () => {
    if (streamControlsData.isRemoteVideoMuted)
      streamControlsData.onRemoteVideoUnMute();
    else streamControlsData.onRemoteVideoMute();
  };

  const toggleLiveChatStatus = () => {
    setLiveChatStatus((prev) => (prev === 'show' ? 'hide' : 'show'));
  };
  const ModalHeader: React.FC = () => {
    return (
      <div className="flex gap-2 items-center p-3">
        <IconSettingSideBarExit className="w-24 h-24 fill-primary" />
        Settings
      </div>
    );
  };
  return (
    <Modal
      onClose={handleClose}
      isOpen={isOpen}
      header={<ModalHeader />}
      className={clsx(className)}
    >
      <div
        className={clsx(
          'h-[400px] bottom-0 flex flex-col justify-between px-12 relative transition-transform overflow-auto',
          !isOpen && 'translate-y-full'
        )}
        onClick={(e) => {
          e.stopPropagation();
        }}
      >
        <div className="divide-y divide-white-20 text-white">
          <div className="py-12 px-12 flex flex-col gap-12">
            <div className="flex gap-8 text-lg">
              <IconSoundBar className="h-20 fill-primary" />
              Sound Bar
            </div>
            <VolumeRangeBar
              value={streamControlsData.volume}
              handleChange={streamControlsData.onVolumeChange}
            />
          </div>
          <div className="py-12 px-12 flex justify-between">
            <div className="flex gap-8 text-lg">
              <IconVoice className="h-20 fill-primary" />
              Mute Sound
            </div>
            <div>
              <Checkbox
                id="voiceMuteToggler"
                onChange={() => toggleVoiceMute()}
                value={
                  streamControlsData.isRemoteVideoMuted ? 'mute' : 'unmute'
                }
                checked={streamControlsData.isRemoteVideoMuted === true}
              />
            </div>
          </div>
          <div className="py-12 px-12 flex justify-between">
            <div className="flex gap-8 text-lg ">
              <IconLiveChat className="h-20 text-primary" />
              Hide Live Chat
            </div>
            <div>
              <Checkbox
                id="liveChatToggler"
                onChange={() => toggleLiveChatStatus()}
                value={liveChatStatus}
                checked={liveChatStatus === 'show'}
              />
            </div>
          </div>
        </div>
        <div>
          <div className="w-full px-16 ">
            <Button
              className="!rounded-xl bg-primary text-white "
              onClick={handleClose}
            >
              Cancel
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
};
