import { createContext } from 'react';

export type IVideoContext = {
  playingVideoId: string;
  setPlayingVideoId: (videoId: any) => void;
};

const VideoContext = createContext<IVideoContext>({
  playingVideoId: '',
  setPlayingVideoId: () => {},
});

export default VideoContext;
