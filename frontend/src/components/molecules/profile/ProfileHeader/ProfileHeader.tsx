import clsx from 'classnames';
import cntl from 'cntl';

import IconMessage from '@/assets/icons/message.svg';
import SettingsIcon from '@/assets/icons/settings.svg';
import { Button } from '@/components/atoms/buttons/Button';
import { useFollowActions } from '@/query/useWhoToFollow';
import paths from '@/utils/constants/paths.constants';

import { ProfileImages } from '../ProfileImages';

export type ProfileHeaderProps = {
  className?: string;
  avatarImage?: string;
  backgroundImage?: string;
  onClickEdit?: () => void;
  onClickFollow?: (id: string) => void;
  id: string;
  isMine?: boolean;
  isFollowing?: boolean;
  isLoadingFollow?: boolean;
};

const rootStyles = cntl`
  profile-header
  w-full
`;

export const ProfileHeader = ({
  className,
  backgroundImage,
  avatarImage,
  onClickEdit,
  onClickFollow,
  id,
  isMine,
  isFollowing,
  isLoadingFollow,
}: ProfileHeaderProps) => {
  return (
    <div className={clsx(rootStyles, className)}>
      <ProfileImages
        avatarImage={avatarImage}
        backgroundImage={backgroundImage}
      />

      <div className="flex justify-end p-[16px]">
        {isMine ? (
          <>
            <div className="flex space-x-12 mr-8">
              <Button size="sm" isAuto className="" onClick={onClickEdit}>
                Edit profile
              </Button>
              <Button
                size="sm"
                isAuto
                category="primary"
                to={paths.settingsNotifications}
                iconBefore={<SettingsIcon />}
              ></Button>
            </div>
          </>
        ) : (
          <div className="flex space-x-8 mr-8">
            <Button
              to={paths.createPrivateRoom(id)}
              size="sm"
              iconBefore={<IconMessage />}
            />
            <Button
              size="sm"
              isAuto
              isLoading={isLoadingFollow}
              category={isFollowing ? 'secondary' : 'primary'}
              onClick={() => {
                if (onClickFollow) onClickFollow(id);
              }}
            >
              {isFollowing ? 'Unfollow' : 'Follow'}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export const ProfileHeaderQuery = (props: ProfileHeaderProps) => {
  const { follow } = useFollowActions();
  return (
    <ProfileHeader
      {...props}
      onClickFollow={follow.mutateAsync}
      isLoadingFollow={follow.isLoading}
    />
  );
};
