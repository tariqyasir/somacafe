import classNames from 'classnames';
import cntl from 'cntl';

import { BaseLayout } from '@/components/layout/BaseLayout';
import { Meta } from '@/components/layout/Meta';
import { SearchNavigation } from '@/components/molecules/navigation/SearchNavigation';

export type VideoScreenProps = {
  className?: string;
};

const rootStyles = cntl`
  video-screen
`;

export const VideoScreen = ({ className }: VideoScreenProps) => {
  return (
    <div className={classNames(rootStyles, className)}>
      <BaseLayout
        title="Video results"
        meta={<Meta title="Search" description="Search page" />}
      >
        <SearchNavigation active="people" />
        <div className="text-center p-48">Video Results Coming Soon...</div>
      </BaseLayout>
    </div>
  );
};
