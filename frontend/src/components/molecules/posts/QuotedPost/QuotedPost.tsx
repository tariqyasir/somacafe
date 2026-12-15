import classNames from 'classnames';
import cntl from 'cntl';
import { useRouter } from 'next/router';

import { Link } from '@/components/atoms/common/Link';
import paths from '@/utils/constants/paths.constants';
import { PostQuote } from '@/utils/constants/types/post.types';
import { stopPrevent } from '@/utils/helpers/preventClick';

import { PostContent } from '../PostContent';
import { PostPoll } from '../PostPoll';

export type QuotedPostProps = {
  className?: string;
  data?: PostQuote | null;
  onVote: (id: number) => void;
};

const rootStyles = cntl`
  quoted-post
  p-8
  border
  border-white
  bg-gray-100
  dark:border-dark
  dark:bg-dark
  lg:hover:bg-white
  lg:dark:hover:bg-primary/5
  rounded-xl
  block
  transition-colors
`;

export const QuotedPost = ({ className, data, onVote }: QuotedPostProps) => {
  const { push } = useRouter();
  if (!data) return null;
  return (
    <div
      onClick={(e) => {
        stopPrevent(e);
        push(paths.post(data?.user?.username, data?.id));
      }}
      className={classNames(rootStyles, className)}
    >
      <Link
        to={data.mine ? paths.profile : paths.user(data.user.username)}
        isLinkStyle
        className="inline-flex items-center space-x-[8px] mb-[16px]"
      >
        <img
          src={data.user?.ava_src || '/assets/images/profile.jpg'}
          alt="ava"
          className="w-[16px] h-[16px] object-cover rounded-full"
        />
        <div>{data.user?.displayName}</div>
      </Link>
      <PostContent
        className="mb-[8px]"
        gif={data.gif}
        post={
          data.postType === 'share'
            ? `You quoted ${data.user.displayName} repost.`
            : data.post
        }
        gallery={data.gallery}
        meta={data.links_meta}
      />
      {data.poll && (
        <PostPoll
          isExpired={data.poll.isExpired}
          isVoted={data.poll.isVoted}
          expireAt={data.poll.expireAt}
          options={data.poll.options}
          onVote={onVote}
        />
      )}
    </div>
  );
};
