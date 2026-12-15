import React from 'react';

import classNames from 'classnames';
import cntl from 'cntl';

import { BaseLayout } from '@/components/layout/BaseLayout';
import { Meta } from '@/components/layout/Meta';
import { SearchNavigation } from '@/components/molecules/navigation/SearchNavigation';
import { BlockUsers } from '@/components/organisms/blocks/BlockUsers';
import { useSearch } from '@/query/useSearch';
import { InfinityUsersTypes } from '@/utils/constants/types/infinityUsers.types';

export type PeopleScreenProps = {
  className?: string;
  data?: InfinityUsersTypes;
  hasNextPage?: boolean;
  fetchNextPage?: () => void;
  isLoading?: boolean;
};

const rootStyles = cntl`
  people-screen
`;

export const PeopleScreen = ({
  className,
  data,
  hasNextPage,
  fetchNextPage,
  isLoading,
}: PeopleScreenProps) => {
  return (
    <div className={classNames(rootStyles, className)}>
      <BaseLayout
        title="Search people"
        isFilledBackground
        meta={<Meta title="Search" description="Search page" />}
      >
        <SearchNavigation active="people" />
        <div className="lg:rounded-xl mt-24 p-24">
          <BlockUsers
            data={data}
            hasNextPage={hasNextPage}
            fetchNextPage={fetchNextPage}
            isLoading={isLoading}
          />
        </div>
      </BaseLayout>
    </div>
  );
};

export const PeopleScreenQuery = () => {
  const { data, hasNextPage, fetchNextPage, isLoading } = useSearch();
  return (
    <PeopleScreen
      data={data}
      hasNextPage={hasNextPage}
      fetchNextPage={fetchNextPage}
      isLoading={isLoading}
    />
  );
};
