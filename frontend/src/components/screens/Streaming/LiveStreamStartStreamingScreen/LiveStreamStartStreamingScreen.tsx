import { useEffect, useState } from 'react';

import { WebRTCAdaptor } from '@antmedia/webrtc_adaptor';
import classNames from 'classnames';
import cntl from 'cntl';
import { useRouter } from 'next/router';
import { isMobile } from 'react-device-detect';

import { Meta } from '@/components/layout/Meta';
import { StreamingStudioLayout } from '@/components/layout/StreamingStudioLayout';
import { StudioCenterPanel } from '@/components/organisms/studio/StudioCenterPanel';
import { StudioLeftPanel } from '@/components/organisms/studio/StudioLeftPanel';
import { StudioRightPanel } from '@/components/organisms/studio/StudioRightPanel';
import { useSession } from '@/query/useSession';
import { handleSocketEvent } from '@/service/socket';
import { socketEventCode } from '@/utils/constants/socketEventCode.constants';
import { StreamControlsData } from '@/utils/constants/types/streamControlsData.types';
import {
  INITIALIZED,
  NO_STREAM_EXIST,
  PUBLISH_CLOSED,
  PUBLISH_FINISHED,
  PUBLISH_STARTED,
  SCREEN_SHARE_STOPPED,
  SCREEN_SHARE_SUPPORTED,
} from '@/utils/constants/webRtcAdaptorEvents.constants';
import { formStreamId } from '@/utils/helpers/formStreamId';

import streamApi from '../../../../service/stream';

const streamApiWssUrl = process.env.NEXT_PUBLIC_STREAM_API_WSS_URL;
const streamApiRtmpUrl = process.env.NEXT_PUBLIC_STREAM_API_RTMP_URL;

export type LiveStreamStartStreamingScreenProps = {
  className?: string;
};

const rootStyles = cntl`
  live-stream-start-streaming-screen
  w-full
`;

export const LiveStreamStartStreamingScreen = ({
  className,
}: LiveStreamStartStreamingScreenProps) => {
  const { data } = useSession();
  const { query, push } = useRouter();

  const viewStreamId = query['stream-id'];
  const isHost = !viewStreamId;
  const userHash = data?.user?.id;

  const [webRTCAdaptor, setWebRTCAdaptor] = useState<any | null>(null);
  const [streamId, setStreamId] = useState<string | null>(null);
  const [volume, setVolume] = useState<number>(50);
  const [isRemoteVideoMuted, setIsRemoteVideoMuted] = useState<boolean>(false);
  const [isInitialized, setIsInitialized] = useState<boolean>(false);
  const [isPublishing, setIsPublishing] = useState<boolean>(false);
  const [isCameraShown, setIsCameraShown] = useState(true);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isScreenShareSupported, setIsScreenShareSupported] =
    useState<boolean>(false);
  const [isScreenSharing, setIsScreenSharing] = useState<boolean>(false);
  const [viewersCount, setViewersCount] = useState<number | null>(null);
  const [shouldRequestViewersCount, setShouldRequestViewersCount] = useState(
    !isHost
  );
  const [settingNavigationOpen, setSettingNavigationOpen] =
    useState<boolean>(false);
  const [inviteNavigationOpen, setInviteNavigationOpen] =
    useState<boolean>(false);
  const [thumbnailNavigationOpen, setThumbnailNavigationOpen] =
    useState<boolean>(false);

  const fetchViewersCount = async () => {
    const streamIdToUse = isHost
      ? (streamId as string)
      : (viewStreamId as string);
    const count = await streamApi.getLiveStreamViewersCount(streamIdToUse);

    setTimeout(() => {
      setViewersCount(count);
    }, 0);
  };

  const handleCameraShow = () => {
    webRTCAdaptor?.turnOnLocalCamera();
    setIsCameraShown(true);
  };

  const handleCameraHide = () => {
    webRTCAdaptor?.turnOffLocalCamera();
    setIsCameraShown(false);
  };

  const handleMute = () => {
    webRTCAdaptor?.muteLocalMic();
    setIsMuted(true);
  };

  const handleUnmute = () => {
    webRTCAdaptor?.unmuteLocalMic();
    setIsMuted(false);
  };

  const handleRemoteVideoMute = () => {
    setIsRemoteVideoMuted(true);
  };

  const handleRemoteVideoUnMute = () => {
    setIsRemoteVideoMuted(false);
  };

  const handleScreenShareStart = () => {
    if (streamId) {
      webRTCAdaptor.switchDesktopCapture(streamId);
      setIsScreenSharing(true);
    }
  };

  const handleScreenShareStop = () => {
    if (streamId) {
      webRTCAdaptor.switchVideoCameraCapture(streamId);
      setIsScreenSharing(false);
    }
  };

  const handlePublishingStart = () => {
    webRTCAdaptor?.publish(streamId);
  };

  const handlePublishingStop = () => {
    if (isScreenSharing) {
      handleScreenShareStop();
    }

    webRTCAdaptor.stop(streamId);
  };

  const handleVolumeControl = (value: number) => {
    setVolume(value);
  };

  const handleSwitchCamera = (cameraId: string | undefined) => {
    if (cameraId && streamId)
      webRTCAdaptor?.switchVideoCameraCapture(streamId, cameraId);
  };

  const handleNewLink = () => {
    if (userHash) {
      if (streamId) {
        handlePublishingStop();
        handleSocketEvent(socketEventCode.SOCKET_ROOM_LEAVE, streamId);
      }
      setStreamId(formStreamId(userHash));
    }
  };

  const handleSettingNavigationClose = () => {
    setSettingNavigationOpen(false);
  };

  const handleSettingNavigationOpen = () => {
    setSettingNavigationOpen(true);
  };

  const handleInviteNavigationClose = () => {
    setInviteNavigationOpen(false);
  };

  const handleInviteNavigationOpen = () => {
    setInviteNavigationOpen(true);
  };

  const handleThumbnailNavigationOpen = () => {
    setThumbnailNavigationOpen(true);
  };

  const handleThumbnailNavigationClose = () => {
    console.log('close');
    setThumbnailNavigationOpen(false);
  };

  const streamControlsData: StreamControlsData = {
    isInitialized,
    isLive: isPublishing,
    isScreenSharing,
    isScreenShareSupported,
    isCameraShown,
    isMuted,
    isMobileView: isMobile,
    volume,
    isRemoteVideoMuted,
    onLiveStart: handlePublishingStart,
    onLiveStop: handlePublishingStop,
    onScreenShareStart: handleScreenShareStart,
    onScreenShareStop: handleScreenShareStop,
    onShowCamera: handleCameraShow,
    onHideCamera: handleCameraHide,
    onMute: handleMute,
    onUnmute: handleUnmute,
    switchWebRTCDevice: handleSwitchCamera,
    onVolumeChange: handleVolumeControl,
    onRemoteVideoMute: handleRemoteVideoMute,
    onRemoteVideoUnMute: handleRemoteVideoUnMute,
  };

  useEffect(() => {
    if (userHash) {
      setStreamId(formStreamId(userHash));
    }
  }, [userHash]);

  useEffect(() => {
    if (!streamId) {
      // if (webRTCAdaptor || !streamId) {
      console.log('webRTCAdaptor already started');
      return undefined;
    }

    const webRTCAdaptorOptions: any = {
      websocket_url: streamApiWssUrl,
      mediaConstraints: {
        video: true,
        audio: true,
      },
      peerconnection_config: null,
    };

    if (isHost) {
      webRTCAdaptorOptions.localVideoId = 'localVideo';
      webRTCAdaptorOptions.sdp_constraints = {
        OfferToReceiveAudio: false,
        OfferToReceiveVideo: false,
      };
      webRTCAdaptorOptions.callback = async (info: any, obj: any) => {
        switch (info) {
          case INITIALIZED:
            setIsInitialized(true);
            break;
          case PUBLISH_STARTED:
            setIsPublishing(true);
            setShouldRequestViewersCount(true);
            break;
          case PUBLISH_FINISHED:
            setIsPublishing(false);
            setShouldRequestViewersCount(false);
            break;
          case PUBLISH_CLOSED:
            setIsPublishing(false);
            setShouldRequestViewersCount(false);
            break;
          case SCREEN_SHARE_SUPPORTED:
            setIsScreenShareSupported(true);
            break;
          case SCREEN_SHARE_STOPPED:
            setIsScreenSharing(false);
            break;
          default:
            console.log(info, obj);
            break;
        }
      };
    } else {
      webRTCAdaptorOptions.remoteVideoId = 'remoteVideo';
      webRTCAdaptorOptions.sdp_constraints = {
        OfferToReceiveAudio: true,
        OfferToReceiveVideo: true,
      };
      webRTCAdaptorOptions.isPlayMode = true;
      webRTCAdaptorOptions.callback = (info: any) => {
        switch (info) {
          case INITIALIZED:
            console.log('remote_callback_intialized');
            setIsInitialized(true);
            setShouldRequestViewersCount(true);
            break;
          case SCREEN_SHARE_SUPPORTED:
            console.log('remote_is_screen_supported');
            setIsScreenShareSupported(true);
            break;
          case SCREEN_SHARE_STOPPED:
            console.log('remote_is_screen_stopped');
            setIsScreenSharing(false);
            break;
          default:
            console.log(info);
            break;
        }
      };
      webRTCAdaptorOptions.callbackError = (error: any) => {
        if (error === NO_STREAM_EXIST) {
          push('/');
        }
      };
    }

    const newWebRTCAdaptor = new WebRTCAdaptor(webRTCAdaptorOptions);

    setWebRTCAdaptor(newWebRTCAdaptor);

    return () => {
      if (newWebRTCAdaptor) {
        newWebRTCAdaptor.stop();
        if (isHost) {
          newWebRTCAdaptor.closeStream();
        }

        newWebRTCAdaptor.closeWebSocket();
      }
    };
  }, [streamId]);

  useEffect(() => {
    if (!isHost && webRTCAdaptor && isInitialized) {
      webRTCAdaptor.play(viewStreamId);
    }
  }, [webRTCAdaptor, isInitialized]);

  useEffect(() => {
    let intervalId: NodeJS.Timer | null = null;

    if (shouldRequestViewersCount) {
      fetchViewersCount();
      intervalId = setInterval(fetchViewersCount, 5000);
    }

    return () => {
      if (intervalId) {
        clearInterval(intervalId);
        setViewersCount(null);
        intervalId = null;
      }
    };
  }, [shouldRequestViewersCount]);

  return (
    <div className={classNames(rootStyles, className)}>
      <StreamingStudioLayout
        meta={<Meta title="Go Live" description="Go Live" />}
        streamControlsData={streamControlsData}
        isSettingNavigationOpen={settingNavigationOpen}
        isInviteNavigationOpen={inviteNavigationOpen}
        handleSettingNavigationClose={handleSettingNavigationClose}
        handleInviteNavigationClose={handleInviteNavigationClose}
        handleThumbnailNavigationOpen={handleThumbnailNavigationOpen}
        streamId={streamId || ''}
        handleNewLink={handleNewLink}
      >
        <div className="flex gap-16 w-full lg:p-40 space-y-[16px] h-full">
          <div className="w-full flex gap-24 h-full">
            {isHost && (
              <div className="hidden lg:block rounded-xl">
                <StudioLeftPanel
                  streamId={streamId}
                  handleNewLink={handleNewLink}
                />
              </div>
            )}
            <div className="w-full rounded-xl ">
              <StudioCenterPanel
                viewersCount={viewersCount}
                streamControlsData={streamControlsData}
                streamId={streamId}
                isThumbnailNavigationOpen={thumbnailNavigationOpen}
                handleSettingNavigationOpen={handleSettingNavigationOpen}
                handleInviteNavigationOpen={handleInviteNavigationOpen}
                handleThumbnailNavigationClose={handleThumbnailNavigationClose}
              />
            </div>
            <div className="absolute z-0 w-full lg:w-fit lg:relative  h-full pt-[100px] lg:pt-0 pb-9 lg:pb-0 pr-9 lg:pr-0 rounded-xl">
              <StudioRightPanel
                streamId={isHost ? streamId : viewStreamId.toString()}
              />
            </div>
          </div>

          {isHost && !!streamId && (
            <div
              className={classNames(
                'self-center hidden absolute bottom-0',
                'flex flex-col gap-8',
                'max-w-max p-16',
                'text-white',
                'bg-primary rounded-xl'
              )}
            >
              <h3 className="font-bold">Credentials for OBS</h3>
              <div className="flex flex-col gap-4 break-all">
                <p>Path: {streamApiRtmpUrl}</p>
                <p>Stream Key: {streamId}</p>
              </div>
            </div>
          )}
        </div>
      </StreamingStudioLayout>
    </div>
  );
};
