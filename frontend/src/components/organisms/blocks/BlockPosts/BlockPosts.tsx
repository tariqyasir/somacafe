import { useState } from 'react';

import clsx from 'classnames';
import cntl from 'cntl';

import { Spinner } from '@/components/atoms/common/Spinner';
import { BlockPostQuery } from '@/components/molecules/blocks/BlockPost';
import { InfinityPostsTypes } from '@/utils/constants/types/infinityPosts.types';
import VideoContext from '@/utils/context/videoContext';
import { useInfiniteComponent } from '@/utils/hooks/useInfiniteComponent';

export type BlockPostsProps = {
  className?: string;
  posts?: InfinityPostsTypes;
  hasNextPage?: boolean;
  fetchNextPage?: () => void;
  isLoading?: boolean;
  isFetchingNextPage: boolean;
};

const rootStyles = cntl`
  block-posts
  lg:space-y-24

  w-full
`;

export const BlockPosts = ({
  className,
  posts,
  hasNextPage,
  fetchNextPage,
  isLoading,
  isFetchingNextPage,
}: BlockPostsProps) => {
  const Trigger = useInfiniteComponent(
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage
  );
  const [playingVideoId, setPlayingVideoId] = useState<string>('');

  return (
    <VideoContext.Provider value={{ playingVideoId, setPlayingVideoId }}>
      <div className={clsx(rootStyles, className)}>
        {isLoading && <Spinner />}
        {posts?.pages.map((page) => (
          <div
            className="lg:space-y-16 w-full divide-y divide-dark/5 dark:divide-white/5 lg:divide-none"
            key={`${page.nextCursor}`}
          >
            {page?.data?.map((item) => {
              return <BlockPostQuery key={`posts-${item.id}`} data={item} />;
            })}
          </div>
        ))}

        <Trigger />
      </div>
    </VideoContext.Provider>
  );
};

export const BlockPostsQuery = (props: BlockPostsProps) => {
  return <BlockPosts {...props} />;
};
