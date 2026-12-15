import classNames from 'classnames';
import cntl from 'cntl';

import { TitleCMSPages } from '@/components/atoms/typography/TitleCMSPages';
import { AuthLayout } from '@/components/layout/AuthLayout';
import { Meta } from '@/components/layout/Meta';
import { NewsBlock } from '@/components/organisms/blocks/NewsBlock';

export type NewsScreenProps = {
  className?: string;
};

const rootStyles = cntl`
  news-screen
`;

export const NewsScreen = ({ className }: NewsScreenProps) => {
  return (
    <div className={classNames(rootStyles, className)}>
      <AuthLayout meta={<Meta title="News" description="News" />}>
        <TitleCMSPages className="mb-8">News</TitleCMSPages>
        <NewsBlock />
      </AuthLayout>
    </div>
  );
};
