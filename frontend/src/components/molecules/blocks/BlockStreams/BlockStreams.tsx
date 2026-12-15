import { StreamTypes } from '@/utils/constants/types/stream.types';

import { BlockStream } from '../BlockStream/BlockStream';

type BlockStreamsProps = {
  streams: StreamTypes[];
};

export const BlockStreams = ({ streams }: BlockStreamsProps) => {
  return (
    <div className="p-[6px] flex flex-wrap w-full justify-start gap-16">
      {streams.map((stream) => (
        <BlockStream key={stream.id} stream={stream} />
      ))}
    </div>
  );
};
