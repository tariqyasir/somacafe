import { useRouter } from 'next/router';

import { BaseLayout } from '@/components/layout/BaseLayout';
import { Meta } from '@/components/layout/Meta';
import { SearchNavigation } from '@/components/molecules/navigation/SearchNavigation';

export type SearchScreenProps = {};

// eslint-disable-next-line no-empty-pattern
export const SearchScreen = ({}) => {
  const { query } = useRouter();
  return (
    <BaseLayout
      title="Search"
      meta={<Meta title="Search" description="Search page" />}
    >
      <SearchNavigation />
      <div className="text-center p-48 flex w-full">
        <div className="mt-58 text-3xl">
          No results for
          <b className="text-primary">&quot;{query.search}&quot;</b>
        </div>
        <div>The term you entered did not bring up any results.</div>
      </div>
    </BaseLayout>
  );
};

export default SearchScreen;
