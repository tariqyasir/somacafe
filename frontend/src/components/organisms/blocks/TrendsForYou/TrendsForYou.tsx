import classNames from 'classnames';
import cntl from 'cntl';

import IconTrendsForYou from '@/assets/icons/hashtag.svg';
import { ShowMoreButton } from '@/components/atoms/buttons/ShowMoreButton';
import { Spinner } from '@/components/atoms/common/Spinner';
import { Title } from '@/components/atoms/common/Title';
import { ItemTrend } from '@/components/molecules/items/ItemTrend';
import { useTrends } from '@/query/useTrends';
import paths from '@/utils/constants/paths.constants';

export type TrendsForYouProps = {
  className?: string;
  data: any;
};

const rootStyles = cntl`
  trends-for-you
  flex-row
  w-full
`;

export const TrendsForYou = ({ className, data }: TrendsForYouProps) => {
  return (
    <div className={classNames(rootStyles, className)}>
      <div className="flex flex-row">
        <div className="flex flex-row p-12 w-full">
          <Title icon={<IconTrendsForYou />}>Trends For You</Title>
        </div>
      </div>
      <div className="p-12 space-y-8">
        {!data ? (
          <Spinner />
        ) : (
          data.map((item: any) => {
            return (
              <ItemTrend
                key={item.hash}
                id={item.hash}
                name={item.hash}
                count={item.totalPosts}
              />
            );
          })
        )}
      </div>

      <div className="mt-12">
        <ShowMoreButton to={paths.trends} />
      </div>
    </div>
  );
};

export const WithQuery = () => {
  const { data } = useTrends();
  const items = data?.pages[0]?.data.slice(0, 5);

  return <TrendsForYou data={items} />;
};

export default WithQuery;
