import classNames from 'classnames';
import cntl from 'cntl';

import { BaseLayout } from '@/components/layout/BaseLayout';
import { Meta } from '@/components/layout/Meta';
import { SearchNavigation } from '@/components/molecules/navigation/SearchNavigation';

export type TopScreenProps = {
  className?: string;
};

const rootStyles = cntl`
  top-screen
`;

export const TopScreen = ({ className }: TopScreenProps) => {
  return (
    <div className={classNames(rootStyles, className)}>
      <BaseLayout
        title="Top results"
        meta={<Meta title="Search" description="Search page" />}
      >
        <SearchNavigation />
        <div className="text-center p-48">Top Results Coming Soon...</div>
      </BaseLayout>
    </div>
  );
};
