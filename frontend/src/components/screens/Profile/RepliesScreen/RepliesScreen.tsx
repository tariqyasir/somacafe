import { BaseLayout } from '@/components/layout/BaseLayout';
import { Meta } from '@/components/layout/Meta';
import { BlockPostsQuery } from '@/components/organisms/blocks/BlockPosts';
import { BlockProfile } from '@/components/organisms/blocks/BlockProfile';
import { useProfile } from '@/query/useProfile';
import { useReplies } from '@/query/useUser';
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

export const RepliesScreen = ({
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
      title={`${user?.displayName || ''} comments`}
      meta={<Meta title="Profile" description="Profile" />}
    >
      <BlockProfile user={user} active="replies" mine={mine} />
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

export const RepliesScreenQuery = ({ mine }: { mine?: boolean }) => {
  const { data: dataProfile } = useProfile();
  const {
    data: dataLikes,
    fetchNextPage,
    hasNextPage,
    isLoading,
    isFetchingNextPage,
  } = useReplies();

  return (
    <RepliesScreen
      user={dataProfile}
      mine={mine}
      data={dataLikes}
      isLoading={isLoading}
      hasNextPage={hasNextPage}
      fetchNextPage={fetchNextPage}
      isFetchingNextPage={isFetchingNextPage}
    />
  );
};
