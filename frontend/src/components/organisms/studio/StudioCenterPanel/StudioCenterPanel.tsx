import { useEffect, useRef } from 'react';

import classNames from 'classnames';
import cntl from 'cntl';
import { useRouter } from 'next/router';
import Webcam from 'react-webcam';

import IconLiveStream from '@/assets/icons/livestreaming.svg';
import IconClose from '@/assets/icons/webcam-close.svg';
import { Button } from '@/components/atoms/buttons/Button';
import { AddThumbnailNavigation } from '@/components/molecules/navigation/AddThumbnailNavigation';
import { StreamControls } from '@/components/molecules/streaming/StreamControls';
import { StreamingMultistream } from '@/components/molecules/streaming/StreamingMultistream';
import { StudioViewSwitch } from '@/components/molecules/streaming/StudioViewSwitch';
import { ViewerCount } from '@/components/molecules/streaming/ViewerCount';
import { StreamControlsData } from '@/utils/constants/types/streamControlsData.types';

import { StreamingTitle } from '../../Streaming/StreamingTitle';

export type StudioCenterPanelProps = {
  className?: string;
  viewersCount: number | null;
  streamControlsData: StreamControlsData;
  streamId: string | null;
  isThumbnailNavigationOpen: boolean;
  handleSettingNavigationOpen: () => void;
  handleInviteNavigationOpen: () => void;
  handleThumbnailNavigationClose: () => void;
};

const rootStyles = cntl`
  studio-center-panel
  h-full
  flex
  flex-col
`;

export const StudioCenterPanel = ({
  className,
  viewersCount,
  streamControlsData,
  streamId,
  isThumbnailNavigationOpen,
  handleSettingNavigationOpen,
  handleInviteNavigationOpen,
  handleThumbnailNavigationClose,
}: StudioCenterPanelProps) => {
  const router = useRouter();
  const isHost = !router.query['stream-id'];
  const remoteVideoRef = useRef<HTMLVideoElement>(null);
  const webcamRef = useRef<any>(null);

  useEffect(() => {
    if (!!remoteVideoRef.current && streamControlsData.volume)
      remoteVideoRef.current.volume = streamControlsData.volume / 100;
  }, [streamControlsData.volume]);

  useEffect(() => {
    if (webcamRef.current) {
      if (streamControlsData.isCameraShown === false) {
        const stream = webcamRef.current.video?.srcObject as MediaStream;
        const tracks = stream.getTracks();
        tracks.forEach((track) => {
          track.stop();
        });
      }
    }
  }, [streamControlsData.isCameraShown]);

  const handleCloseStreaming = () => {
    router.push('/streaming/home');
  };

  const swtichCamera = async () => {
    const currentStream = webcamRef.current?.video?.srcObject as MediaStream;
    const currentTrack = currentStream?.getVideoTracks()[0];
    currentTrack?.stop();
    const devices = await navigator.mediaDevices.enumerateDevices();
    const cameras: any[] = devices.filter(
      (device) => device.kind === 'videoinput'
    );
    const currentIndex = cameras.findIndex(
      (camera: any) => camera.deviceId === currentTrack?.getSettings().deviceId
    );
    const nextIndex = (currentIndex + 1) % cameras.length;
    const nextCamera = cameras[nextIndex];
    const newStream = await navigator.mediaDevices.getUserMedia({
      video: { deviceId: { exact: nextCamera?.deviceId } },
    });
    streamControlsData.switchWebRTCDevice(nextCamera?.deviceId);
    if (webcamRef.current) webcamRef.current.video!.srcObject = newStream;
  };

  useEffect(() => {
    if (remoteVideoRef.current) {
      remoteVideoRef.current.muted = streamControlsData.isMuted;
    }
  }, [streamControlsData.isMuted]);

  const fetchCurrentImage = () => {
    const imageSrc = webcamRef.current.getScreenshot();
    return imageSrc;
  };

  return (
    <div className={classNames(rootStyles, className, 'w-full')}>
      <div className="flex items-center justify-center w-full relative h-full overflow-hidden bg-[#000000] rounded-lg">
        {isHost &&
          (streamControlsData.isCameraShown ? (
            <Webcam
              ref={webcamRef}
              audio={streamControlsData.isMuted}
              style={{ maxWidth: 'none' }}
              className="h-full w-auto md:h-auto md:w-full"
            />
          ) : (
            <div className="bg-black w-[97vw] max-w-[640px] h-[73vw] max-h-[480px]"></div>
          ))}

        {!isHost && (
          <video id="remoteVideo" ref={remoteVideoRef} autoPlay></video>
        )}
        <div
          className={classNames(
            'flex flex-col gap-8',
            'absolute top-[64px] lg:top-24 left-24'
          )}
        >
          <StreamingTitle
            fetchCurrentImage={fetchCurrentImage}
            streamId={streamId}
          />
          <ViewerCount viewersCount={viewersCount} />
        </div>
        <div className="hidden lg:block lg:absolute top-24 right-24">
          <button onClick={handleCloseStreaming}>
            <IconClose className="w-24 fill-white bg-primary p-1 rounded-md cursor-pointer" />
          </button>
        </div>
        <StreamControls
          className={classNames(
            'absolute bottom-[32px] lg:bottom-12 right-8 lg:right-auto z-20',
            'justify-self-center',
            'flex flex-col lg:flex-row justify-center items-center gap-8',
            'py-16'
          )}
          data={streamControlsData}
          switchCamera={swtichCamera}
          settingNavigationOpen={handleSettingNavigationOpen}
          inviteNavigationOpen={handleInviteNavigationOpen}
        />
      </div>
      {isHost && <StudioViewSwitch className="hidden lg:flex" />}
      {isHost && (
        <StreamingMultistream streamId={streamId} className="hidden lg:block" />
      )}
      {isHost && (
        <AddThumbnailNavigation
          isOpen={isThumbnailNavigationOpen}
          handleClose={handleThumbnailNavigationClose}
          fetchCurrentImage={fetchCurrentImage}
          streamId={streamId}
          className="block lg:hidden"
        />
      )}
      {isHost && !streamControlsData.isLive && (
        <div className="absolute bottom-[50px] w-full flex lg:hidden justify-center">
          <Button
            className="!rounded-lg flex !px-0 max-w-[250px]"
            iconBefore={<IconLiveStream />}
            onClick={streamControlsData.onLiveStart}
          >
            Start Streaming
          </Button>
        </div>
      )}
    </div>
  );
};
