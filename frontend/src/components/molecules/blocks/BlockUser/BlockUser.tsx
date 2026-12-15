import clsx from 'classnames';
import cntl from 'cntl';

import { Button } from '@/components/atoms/buttons/Button';
import { Link } from '@/components/atoms/common/Link';
import { useFollowActions } from '@/query/useWhoToFollow';
import paths from '@/utils/constants/paths.constants';

export type BlockUserProps = {
  className?: string;
  image?: string | undefined;
  name?: string | undefined;
  id?: string | undefined;
  isReversed?: boolean;
  username?: string;
  isFollow?: boolean;
  onFollow?: (id: string | undefined) => void;
  onBlock?: (name: string) => void;
  onMute?: (name: string) => void;
  bio?: string;
  isFollowing?: boolean;
  isBlocking?: boolean;
  isMuting?: boolean;
  isLoading?: boolean;
  mine?: boolean;
};

const rootStyles = cntl`
  block-user
  font-bold
  flex
  items-center
  justify-between
  no-underline
`;

export const BlockUser = ({
  className,
  image,
  name,
  username,
  id,
  isReversed,
  isFollow,
  bio,
  onFollow,
  onBlock,
  onMute,
  isMuting,
  isBlocking,
  isFollowing,
  isLoading,
  mine,
}: BlockUserProps) => {
  const Root = id ? (Link as any) : 'div';
  const rootProps = id
    ? {
        isLinkStyle: true,
        to: mine ? paths.profile : paths.user(name || ''),
      }
    : {};

  function handleFollowClick(e: any) {
    e.preventDefault();
    if (onFollow) {
      onFollow(id);
    }
  }

  return (
    <Root className={clsx(rootStyles, className)} {...rootProps}>
      <div className="inline-flex items-center w-max">
        <img
          className={clsx(
            'rounded-full w-[40px] h-[40px] xl:w-[50px] xl:h-[50px] object-cover',
            isReversed ? 'order-2 ml-8' : 'mr-8'
          )}
          src={image || '/assets/images/profile.jpg'}
          alt="User avatar"
        />

        <div>
          {username && (
            <div className="font-normal text-black dark:text-white">
              {username}
            </div>
          )}
          {name && (
            <div className={clsx({ 'order-1': isReversed })}>@{name}</div>
          )}
          {bio && (
            <div className="font-normal text-dark-20 dark:text-white-20">
              {bio}
            </div>
          )}
        </div>
      </div>
      {onBlock && name && (
        <Button
          isAuto
          isLoading={isLoading}
          size="xs"
          category={isBlocking ? 'primary' : 'secondary'}
          onClick={(e) => {
            e.preventDefault();
            onBlock(name);
          }}
        >
          {isBlocking ? 'Unblock' : 'Block'}
        </Button>
      )}
      {onMute && name && (
        <Button
          isAuto
          isLoading={isLoading}
          size="xs"
          category={isMuting ? 'primary' : 'secondary'}
          onClick={(e) => {
            e.preventDefault();
            onMute(name);
          }}
        >
          {isMuting ? 'Unmute' : 'Mute'}
        </Button>
      )}
      {isFollow && (
        <Button
          isAuto
          isLoading={isLoading}
          size="xs"
          category={isFollowing ? 'secondary' : 'primary'}
          onClick={handleFollowClick}
        >
          {isFollowing ? 'Unfollow' : 'Follow'}
        </Button>
      )}
    </Root>
  );
};

export const BlockUserQuery = (props: BlockUserProps) => {
  const { follow } = useFollowActions();
  return (
    <BlockUser
      {...props}
      onFollow={follow.mutateAsync}
      isFollowing={
        follow.data !== undefined ? follow.data.result : props.isFollowing
      }
      isLoading={follow.isLoading}
    />
  );
};
