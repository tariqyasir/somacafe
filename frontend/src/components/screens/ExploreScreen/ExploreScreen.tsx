import { ReactNode } from 'react';

import { BaseLayout } from '@/components/layout/BaseLayout';
import { Meta } from '@/components/layout/Meta';

export type ExploreScreenProps = {
  children?: string | ReactNode;
};

export const ExploreScreen = ({
  children = 'Explore coming soon',
}: ExploreScreenProps) => {
  return (
    <BaseLayout
      title="Explore"
      meta={<Meta title="Explore" description="Explore page" />}
    >
      {children}
    </BaseLayout>
  );
};
