import { FunctionComponent } from 'react';

import { BaseLayout } from '@/components/layout/BaseLayout';
import { Meta } from '@/components/layout/Meta';
import { BlockPostsQuery } from '@/components/organisms/blocks/BlockPosts';
import { BlockProfile } from '@/components/organisms/blocks/BlockProfile';
import { useUserPosts } from '@/query/usePosts';
import { useProfile } from '@/query/useProfile';
import { InfinityPostsTypes } from '@/utils/constants/types/infinityPosts.types';
import { UserTypes } from '@/utils/constants/types/user.types';

export type Props = {
  className?: string;
  user: UserTypes;
  posts?: InfinityPostsTypes;
  mine?: boolean;
  hasNextPage?: boolean;
  fetchNextPage?: () => void;
  isLoading?: boolean;
  isFetchingNextPage: boolean;
};

export const ProfileScreen: FunctionComponent<Props> = ({
  user,
  posts,
  mine,
  hasNextPage,
  fetchNextPage,
  isLoading,
  isFetchingNextPage,
}: Props) => {
  return (
    <BaseLayout
      title={user?.displayName || ''}
      meta={<Meta title="Profile" description="Profile" />}
    >
      <BlockProfile user={user} active="posts" mine={mine} />
      <BlockPostsQuery
        posts={posts}
        fetchNextPage={fetchNextPage}
        hasNextPage={hasNextPage}
        isLoading={isLoading}
        isFetchingNextPage={isFetchingNextPage}
      />
    </BaseLayout>
  );
};

export const ProfileScreenQuery = ({ mine }: { mine?: boolean }) => {
  const { data, fetchNextPage, hasNextPage, isLoading, isFetchingNextPage } =
    useUserPosts();
  const { data: dataProfile } = useProfile();

  return (
    <ProfileScreen
      posts={data}
      user={dataProfile}
      mine={mine}
      fetchNextPage={fetchNextPage}
      hasNextPage={hasNextPage}
      isLoading={isLoading}
      isFetchingNextPage={isFetchingNextPage}
    />
  );
};
