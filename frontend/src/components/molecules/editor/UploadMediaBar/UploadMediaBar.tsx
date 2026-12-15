import React from 'react';

// import { EmojiPicker } from './components/EmojiPicker/EmojiPicker';
import { PollPicker } from './components/PollPicker';
import { UploadImgVideo } from './components/UploadImgVideo/UploadImgVideo';

export const UploadMediaBar = ({ type }: { type: string }) => {
  return (
    <div className="inline-flex items-center justify-center space-x-8">
      <UploadImgVideo />
      {/* <EmojiPicker /> */}
      {type === 'post' && <PollPicker />}
    </div>
  );
};
