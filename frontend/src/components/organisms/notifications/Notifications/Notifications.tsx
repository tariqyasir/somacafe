import { ReactNode } from 'react';

import classNames from 'classnames';
import cntl from 'cntl';

import { Spinner } from '@/components/atoms/common/Spinner';
import { Notification } from '@/components/molecules/notifications/Notification';
import { useNotifications } from '@/query/useNotifications';
import paths from '@/utils/constants/paths.constants';
import { useInfiniteComponent } from '@/utils/hooks/useInfiniteComponent';

export type NotificationsProps = {
  className?: string;
  children?: string | ReactNode;
  data?: any;
  hasNextPage?: boolean;
  fetchNextPage?: () => void;
  isLoading?: boolean;
  isFetchingNextPage?: boolean;
};

const rootStyles = cntl`
  notifications
`;

export const Notifications = ({
  className,
  data,
  hasNextPage,
  fetchNextPage,
  isLoading,
  isFetchingNextPage,
}: NotificationsProps) => {
  const Trigger = useInfiniteComponent(
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage
  );
  return (
    <div className={classNames(rootStyles, className)}>
      {isLoading && <Spinner />}

      {data?.pages.map((page: any, index: number) => (
        <div
          className="bg-white dark:bg-dark lg:rounded-xl w-full divide-y divide-dark/10 dark:divide-white/10 overflow-hidden"
          key={`${page.nextCursor}`}
        >
          {page?.data?.map((item: any, idx: number) => {
            let url = '';

            if (item.type === 'MESSAGE') {
              url = paths.message(item.room_id);
            } else if (item.type === 'FOLLOW') {
              url = paths.user(item.from_user?.username);
            } else if (
              item.type === 'SHARE' ||
              item.type === 'REPLY' ||
              item.type === 'MENTTION' ||
              item.type === 'LIKE' ||
              item.type === 'QUOTE'
            ) {
              if (item.post?.hash) {
                url = paths.post(item.from_user?.username, item.post?.hash);
              }
            }

            return (
              <Notification
                key={`${item.type}-${index}-${idx}`}
                type={item.type}
                text={item.message || item?.post?.post}
                url={url}
                image={item?.from_user?.ava_src}
                name={item?.from_user?.username}
              />
            );
          })}
        </div>
      ))}

      <Trigger />
    </div>
  );
};

export const NotificationsQuery = () => {
  const { data, hasNextPage, isLoading, fetchNextPage, isFetchingNextPage } =
    useNotifications();

  return (
    <Notifications
      data={data}
      hasNextPage={hasNextPage}
      isFetchingNextPage={isFetchingNextPage}
      isLoading={isLoading}
      fetchNextPage={fetchNextPage}
    />
  );
};
