import classnames from 'classnames';
import { useRouter } from 'next/router';

import CameraSwitchIcon from '@/assets/icons/camera-switch.svg';
import IconSettings from '@/assets/icons/settings.svg';
import { StreamControlsData } from '@/utils/constants/types/streamControlsData.types';

import CameraOffIcon from '../../../../assets/icons/camera-off.svg';
import CameraOnIcon from '../../../../assets/icons/camera-on.svg';
import FullScreenIcon from '../../../../assets/icons/fullscreen.svg';
import InviteGuestIcon from '../../../../assets/icons/invite-guest.svg';
import MicrophoneOffIcon from '../../../../assets/icons/microphone-off.svg';
import MicrophoneOnIcon from '../../../../assets/icons/microphone-on.svg';
import ScreenShareStartIcon from '../../../../assets/icons/screen-share-start.svg';
import ScreenShareStopIcon from '../../../../assets/icons/screen-share-stop.svg';
import StreamingHeartIcon from '../../../../assets/icons/streaming-heart.svg';
import { StreamControlsButton } from '../StreamControlsButton';

type StreamControlsProps = {
  className?: string;
  data: StreamControlsData;
  switchCamera?: () => void;
  settingNavigationOpen?: () => void;
  inviteNavigationOpen?: () => void;
};

export const StreamControls = ({
  className,
  data,
  switchCamera,
  settingNavigationOpen,
  inviteNavigationOpen,
}: StreamControlsProps) => {
  const { query } = useRouter();
  const isHost = !query['stream-id'];
  const {
    isInitialized,
    isLive,
    isCameraShown,
    isMuted,
    isScreenShareSupported,
    isScreenSharing,
    onScreenShareStart,
    onScreenShareStop,
    onMute,
    onUnmute,
    onShowCamera,
    onHideCamera,
  } = data;

  return (
    <div className={classnames(className ?? '')}>
      <StreamingHeartIcon className="block lg:hidden w-32" />
      <StreamControlsButton
        isDisabled={!isInitialized}
        className="hidden lg:block"
      >
        <FullScreenIcon />
      </StreamControlsButton>

      {/* <div className="border border-white h-18 hidden lg:block" /> */}

      {isHost && (
        <StreamControlsButton
          // isDisabled={!isInitialized}
          className="block lg:hidden"
          onClick={inviteNavigationOpen}
        >
          <InviteGuestIcon />
        </StreamControlsButton>
      )}

      <div className="border border-white h-18 hidden lg:block" />

      {isCameraShown ? (
        <StreamControlsButton
          isDisabled={!isInitialized}
          onClick={onHideCamera}
        >
          <CameraOnIcon />
        </StreamControlsButton>
      ) : (
        <StreamControlsButton
          isDisabled={!isInitialized}
          onClick={onShowCamera}
        >
          <CameraOffIcon />
        </StreamControlsButton>
      )}

      <div className="border border-white h-18 hidden lg:block" />

      {isMuted ? (
        <StreamControlsButton isDisabled={!isInitialized} onClick={onUnmute}>
          <MicrophoneOffIcon />
        </StreamControlsButton>
      ) : (
        <StreamControlsButton isDisabled={!isInitialized} onClick={onMute}>
          <MicrophoneOnIcon />
        </StreamControlsButton>
      )}

      {/* <div className="border border-white h-18" /> */}

      <StreamControlsButton onClick={switchCamera} className="block lg:hidden">
        <CameraSwitchIcon />
      </StreamControlsButton>

      <div className="border border-white h-18 hidden lg:block" />

      {isScreenShareSupported &&
        (isScreenSharing ? (
          <StreamControlsButton
            className="hidden lg:block bg-red"
            onClick={onScreenShareStop}
          >
            <ScreenShareStopIcon />
          </StreamControlsButton>
        ) : (
          <StreamControlsButton
            className="hidden lg:block bg-red"
            isDisabled={!isScreenShareSupported || !isLive}
            onClick={onScreenShareStart}
          >
            <ScreenShareStartIcon />
          </StreamControlsButton>
        ))}

      {!isHost && (
        <StreamControlsButton
          className="lg:hidden"
          onClick={settingNavigationOpen}
        >
          <IconSettings />
        </StreamControlsButton>
      )}
    </div>
  );
};
