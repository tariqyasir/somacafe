import classNames from 'classnames';
import cntl from 'cntl';

import IconReply from '@/assets/icons/comment.svg';
import IconMedia from '@/assets/icons/image-default.svg';
import IconLikes from '@/assets/icons/likes.svg';
import IconLiveStreaming from '@/assets/icons/livestreaming.svg';
import IconPosts from '@/assets/icons/posts.svg';
import { Button } from '@/components/atoms/buttons/Button';
import paths from '@/utils/constants/paths.constants';

export type ProfileNavigationProps = {
  className?: string;
  active?: 'posts' | 'replies' | 'likes' | 'media' | 'streams';
  mine?: boolean;
  userId: string;
};

const rootStyles = cntl`
  profile-navigation
`;

export const ProfileNavigation = ({
  className,
  active,
  mine,
  userId,
}: ProfileNavigationProps) => {
  return (
    <div className={classNames(rootStyles, className)}>
      <div className="flex flex-row w-full md:space-x-1 max-w-full overflow-auto">
        <Button
          category={active === 'posts' ? 'tertiaryactive' : 'tertiary'}
          isDisabled={active === 'posts'}
          to={mine ? paths.profile : paths.user(userId)}
          className="mb-auto"
          iconBefore={<IconPosts />}
        >
          Posts
        </Button>

        <Button
          category={active === 'replies' ? 'tertiaryactive' : 'tertiary'}
          isDisabled={active === 'replies'}
          to={mine ? paths.profilereplies : paths.userReplies(userId)}
          className="mb-auto"
          iconBefore={<IconReply />}
        >
          Comments
        </Button>

        <Button
          category={active === 'likes' ? 'tertiaryactive' : 'tertiary'}
          isDisabled={active === 'likes'}
          to={mine ? paths.profilelikes : paths.userLikes(userId)}
          className="mb-auto"
          iconBefore={<IconLikes />}
        >
          Likes
        </Button>

        <Button
          category={active === 'media' ? 'tertiaryactive' : 'tertiary'}
          isDisabled={active === 'media'}
          to={mine ? paths.profilemedia : paths.userMedia(userId)}
          className="mb-auto"
          iconBefore={<IconMedia />}
        >
          Media
        </Button>

        <Button
          category={active === 'streams' ? 'tertiaryactive' : 'tertiary'}
          isDisabled={active === 'streams'}
          to={mine ? paths.profilestreams : paths.userStreams(userId)}
          className="mb-auto"
          iconBefore={<IconLiveStreaming />}
        >
          Streams
        </Button>
      </div>
    </div>
  );
};
