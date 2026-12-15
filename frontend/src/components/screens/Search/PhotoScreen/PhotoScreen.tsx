import React from 'react';

import classNames from 'classnames';
import cntl from 'cntl';

import { BaseLayout } from '@/components/layout/BaseLayout';
import { Meta } from '@/components/layout/Meta';
import { SearchNavigation } from '@/components/molecules/navigation/SearchNavigation';
import { BlockPostsQuery } from '@/components/organisms/blocks/BlockPosts';
import { useSearch } from '@/query/useSearch';
import { InfinityPostsTypes } from '@/utils/constants/types/infinityPosts.types';

export type PhotoScreenProps = {
  className?: string;
  data?: InfinityPostsTypes;
  hasNextPage?: boolean;
  fetchNextPage?: () => void;
  isLoading?: boolean;
  isFetchingNextPage: boolean;
};

const rootStyles = cntl`
  people-screen
`;

export const PhotoScreen = ({
  className,
  data,
  hasNextPage,
  fetchNextPage,
  isLoading,
  isFetchingNextPage,
}: PhotoScreenProps) => {
  return (
    <div className={classNames(rootStyles, className)}>
      <BaseLayout
        title="Search photos"
        meta={<Meta title="Search" description="Search page" />}
      >
        <SearchNavigation active="photos" />
        <div className="lg:rounded-xl mt-24">
          <BlockPostsQuery
            posts={data}
            hasNextPage={hasNextPage}
            fetchNextPage={fetchNextPage}
            isLoading={isLoading}
            isFetchingNextPage={isFetchingNextPage}
          />
        </div>
      </BaseLayout>
    </div>
  );
};

export const PhotoScreenQuery = () => {
  const { data, hasNextPage, fetchNextPage, isLoading, isFetchingNextPage } =
    useSearch();

  return (
    <>
      <PhotoScreen
        data={data}
        hasNextPage={hasNextPage}
        fetchNextPage={fetchNextPage}
        isLoading={isLoading}
        isFetchingNextPage={isFetchingNextPage}
      />
    </>
  );
};
