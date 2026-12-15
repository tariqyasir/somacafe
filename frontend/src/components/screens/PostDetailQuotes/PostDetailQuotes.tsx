import { BaseLayout } from '@/components/layout/BaseLayout';
import { Meta } from '@/components/layout/Meta';
import { BlockBack } from '@/components/organisms/blocks/BlockBack';
import { BlockPostsQuery } from '@/components/organisms/blocks/BlockPosts';
import { usePostQuotes } from '@/query/usePosts';
import { InfinityPostsTypes } from '@/utils/constants/types/infinityPosts.types';

export type PostDetailQuotesProps = {
  data?: InfinityPostsTypes;
  hasNextPage?: boolean;
  fetchNextPage?: () => void;
  isLoading?: boolean;
  isFetchingNextPage: boolean;
};

export const PostDetailQuotes = ({
  data,
  hasNextPage,
  fetchNextPage,
  isLoading,
  isFetchingNextPage,
}: PostDetailQuotesProps) => {
  return (
    <BaseLayout
      title="Post"
      meta={<Meta title="Post quotes" description="Privacy page" />}
    >
      <BlockBack className="mb-[16px]">Quote posts</BlockBack>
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

export const PostDetailQuotesQuery = () => {
  const {
    data: dataMedia,
    hasNextPage,
    isLoading,
    fetchNextPage,
    isFetchingNextPage,
  } = usePostQuotes();

  return (
    <PostDetailQuotes
      isFetchingNextPage={isFetchingNextPage}
      data={dataMedia}
      isLoading={isLoading}
      hasNextPage={hasNextPage}
      fetchNextPage={fetchNextPage}
    />
  );
};
