import { Link } from '@/components/atoms/common/Link';
import paths from '@/utils/constants/paths.constants';
import { StreamTypes } from '@/utils/constants/types/stream.types';

const streamApiUrl = process.env.NEXT_PUBLIC_STREAM_API_URL;

type BlockStreamProps = {
  stream: StreamTypes;
};

export const BlockStream = ({ stream }: BlockStreamProps) => {
  const { stream_id: streamId, username } = stream;

  return (
    <div className="p-[12px] flex-wrap w-full lg:w-[280px] border-solid border-2 border-slate-700 border-rounded-xl">
      <div>
        <iframe
          width="100%"
          src={`${streamApiUrl}/play.html?name=${streamId}&autoplay=false`}
          title="Stream player"
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        ></iframe>
      </div>
      <Link to={paths.user(username || '')} isLinkStyle={true}>
        <div className="text-primary text-sm font-bold underline underline-offset-1">
          @{username}
        </div>
      </Link>
    </div>
  );
};
