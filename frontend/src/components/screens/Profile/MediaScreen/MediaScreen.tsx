import { BaseLayout } from '@/components/layout/BaseLayout';
import { Meta } from '@/components/layout/Meta';
import { BlockPostsQuery } from '@/components/organisms/blocks/BlockPosts';
import { BlockProfile } from '@/components/organisms/blocks/BlockProfile';
import { useProfile } from '@/query/useProfile';
import { useMediaPosts } from '@/query/useUser';
import { InfinityPostsTypes } from '@/utils/constants/types/infinityPosts.types';
import { UserTypes } from '@/utils/constants/types/user.types';

export type Props = {
  user: UserTypes;
  mine?: boolean;
  data?: InfinityPostsTypes;
  hasNextPage?: boolean;
  fetchNextPage?: () => void;
  isLoading?: boolean;
  isFetchingNextPage: boolean;
};

export const MediaScreen = ({
  user,
  mine,
  data,
  hasNextPage,
  fetchNextPage,
  isLoading,
  isFetchingNextPage,
}: Props) => {
  return (
    <BaseLayout
      title={`${user?.displayName || ''} media`}
      meta={<Meta title="Profile" description="Profile" />}
    >
      <BlockProfile user={user} active="media" mine={mine} />
      <BlockPostsQuery
        posts={data}
        isLoading={isLoading}
        hasNextPage={hasNextPage}
        fetchNextPage={fetchNextPage}
        isFetchingNextPage={isFetchingNextPage}
      />
    </BaseLayout>
  );
};

export const MediaScreenQuery = ({ mine }: { mine?: boolean }) => {
  const { data: dataProfile } = useProfile();
  const {
    data: dataMedia,
    hasNextPage,
    isLoading,
    fetchNextPage,
    isFetchingNextPage,
  } = useMediaPosts();

  return (
    <MediaScreen
      user={dataProfile}
      mine={mine}
      data={dataMedia}
      isLoading={isLoading}
      hasNextPage={hasNextPage}
      fetchNextPage={fetchNextPage}
      isFetchingNextPage={isFetchingNextPage}
    />
  );
};
