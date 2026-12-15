import IconWhoToFollow from '@/assets/icons/whotofollow.svg';
import { Title } from '@/components/atoms/common/Title';
import { BaseLayout } from '@/components/layout/BaseLayout';
import { Meta } from '@/components/layout/Meta';
import { BlockUserQuery } from '@/components/molecules/blocks/BlockUser';
import { useWhoToFollow } from '@/query/useWhoToFollow';
import { useInfiniteComponent } from '@/utils/hooks/useInfiniteComponent';

export type ConnectScreenProps = {
  className?: string;
  data?: any;
  hasNextPage?: boolean;
  isFetchingNextPage?: boolean;
  fetchNextPage?: () => void;
};

export const ConnectScreen = ({
  data,
  hasNextPage,
  fetchNextPage,
  isFetchingNextPage,
}: ConnectScreenProps) => {
  const Trigger = useInfiniteComponent(
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage
  );
  return (
    <BaseLayout
      title="Who to follow"
      isFollowModule={false}
      isFilledBackground
      meta={<Meta title="Explore" description="Explore page" />}
    >
      <Title className="p-16 mb-24" icon={<IconWhoToFollow />}>
        Suggested for you
      </Title>
      <div className="px-16">
        {data?.pages.map((page: any) => (
          <div className="space-y-16" key={`${page.nextCursor}`}>
            {page?.data?.map((item: any) => {
              return (
                <BlockUserQuery
                  key={item.id}
                  image={item.ava_src}
                  name={item.username}
                  id={item.id}
                  username={item.displayName}
                  bio={item.bio}
                  isFollow
                  isFollowing={item.isFollowed}
                />
              );
            })}
          </div>
        ))}
      </div>
      <Trigger />
    </BaseLayout>
  );
};

const WithQuery = () => {
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage } =
    useWhoToFollow();
  return (
    <ConnectScreen
      data={data}
      fetchNextPage={fetchNextPage}
      hasNextPage={hasNextPage}
      isFetchingNextPage={isFetchingNextPage}
    />
  );
};

export default WithQuery;
