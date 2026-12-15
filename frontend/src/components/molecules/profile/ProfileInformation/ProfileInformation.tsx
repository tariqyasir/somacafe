import classNames from 'classnames';
import cntl from 'cntl';
import moment from 'moment';

import { Link } from '@/components/atoms/common/Link';
import paths from '@/utils/constants/paths.constants';

export type ProfileInformationProps = {
  className?: string;
  username?: string;
  displayName?: string;
  following_count?: number;
  followers_count?: number;
  bio?: string;
  joined?: string;
  mine?: boolean;
  userId: string;
  isFollowingMe?: boolean;
};

const rootStyles = cntl`
  profile-information
  space-y-12
`;

export const ProfileInformation = ({
  className,
  username,
  displayName,
  following_count,
  followers_count,
  bio,
  joined,
  mine,
  userId,
  isFollowingMe,
}: ProfileInformationProps) => {
  return (
    <div className={classNames(rootStyles, className)}>
      <div className="flex items-center">
        <div className="font-bold">
          <div>{displayName}</div>
          <div className="text-primary ">@{username}</div>
        </div>
        {isFollowingMe && (
          <div className="py-[4px] px-[8px] font-bold text-[14px] ml-[16px] bg-dark/5 dark:bg-white/5 rounded-[5px]">
            Follows You
          </div>
        )}
      </div>
      <div className="text-left">
        Joined: {moment(joined).format('D MMMM YYYY')}
      </div>
      <div className="flex w-full space-x-[16px]">
        <Link
          isLinkStyle
          to={mine ? paths.profilefollowing : paths.userFollowing(userId)}
        >
          <span className="font-bold text-primary">{following_count}</span>{' '}
          <span>Following</span>
        </Link>

        <Link
          isLinkStyle
          to={mine ? paths.profilefollower : paths.userFollowers(userId)}
        >
          <span className="font-bold text-primary">{followers_count}</span>{' '}
          <span>Followers</span>
        </Link>
      </div>

      <div className="flex flex-row w-full h-48">
        <div>{bio}</div>
      </div>
    </div>
  );
};
