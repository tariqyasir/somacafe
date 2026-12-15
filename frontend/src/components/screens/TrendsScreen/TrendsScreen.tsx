import IconTrendsForYou from '@/assets/icons/hashtag.svg';
import { Title } from '@/components/atoms/common/Title';
import { BaseLayout } from '@/components/layout/BaseLayout';
import { Meta } from '@/components/layout/Meta';
import { ItemTrend } from '@/components/molecules/items/ItemTrend';
import { useTrends } from '@/query/useTrends';
import { useInfiniteComponent } from '@/utils/hooks/useInfiniteComponent';

export type TrendsScreenProps = {
  className?: string;
  data?: any;
  hasNextPage?: boolean;
  fetchNextPage?: () => void;
  isFetchingNextPage?: boolean;
};

export const TrendsScreen = ({
  data,
  hasNextPage,
  fetchNextPage,
  isFetchingNextPage,
}: TrendsScreenProps) => {
  const Trigger = useInfiniteComponent(
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage
  );
  return (
    <BaseLayout
      title="Trends for you"
      isTrendsModule={false}
      isFilledBackground
      meta={<Meta title="Explore" description="Explore page" />}
    >
      <Title className="p-16 mb-24" icon={<IconTrendsForYou />}>
        Trends
      </Title>
      {data?.pages.map((page: any) => (
        <div className="space-y-16 px-[16px]" key={`${page.nextCursor}`}>
          {page?.data?.map((item: any) => {
            return (
              <ItemTrend
                key={item.hash}
                id={item.hash}
                name={item.hash}
                count={item.totalPosts}
              />
            );
          })}
        </div>
      ))}
      <Trigger />
    </BaseLayout>
  );
};

export const TrendsScreenQuery = () => {
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage } = useTrends();
  return (
    <TrendsScreen
      data={data}
      fetchNextPage={fetchNextPage}
      hasNextPage={hasNextPage}
      isFetchingNextPage={isFetchingNextPage}
    />
  );
};
