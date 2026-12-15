import classNames from 'classnames';
import cntl from 'cntl';

import { Spinner } from '@/components/atoms/common/Spinner';
import { BlockUserQuery } from '@/components/molecules/blocks/BlockUser';
import { InfinityUsersTypes } from '@/utils/constants/types/infinityUsers.types';
import { useInfiniteComponent } from '@/utils/hooks/useInfiniteComponent';

export type BlockUsersProps = {
  className?: string;
  data?: InfinityUsersTypes;
  hasNextPage?: boolean;
  fetchNextPage?: () => void;
  isLoading?: boolean;
};

const rootStyles = cntl`
  block-users
`;

export const BlockUsers = ({
  className,
  data,
  fetchNextPage,
  hasNextPage,
  isLoading,
}: BlockUsersProps) => {
  const Trigger = useInfiniteComponent(fetchNextPage, hasNextPage, isLoading);
  return (
    <div className={classNames(rootStyles, className)}>
      {isLoading && <Spinner />}
      {data?.pages.map((page) => (
        <div className="space-y-16" key={`${page.nextCursor}`}>
          {page?.data?.map((item) => {
            return (
              <BlockUserQuery
                key={item.user_id || item.id}
                image={item.ava_src}
                name={item.username}
                id={item.user_id || item.id}
                username={item.displayName}
                isFollowing={item.isFollowed || item.isFollow}
                isFollow={!item.mine}
                mine={item.mine}
              />
            );
          })}
        </div>
      ))}
      <Trigger />
    </div>
  );
};
