import { useRef, useEffect } from 'react';

import classNames from 'classnames';
import cntl from 'cntl';
import { useRouter } from 'next/router';

import IconComment from '@/assets/icons/reply.svg';
import { Title } from '@/components/atoms/common/Title';
import { BaseLayout } from '@/components/layout/BaseLayout';
import { BlockPostQuery } from '@/components/molecules/blocks/BlockPost';
import { BlockBack } from '@/components/organisms/blocks/BlockBack';
import { BlockPostsQuery } from '@/components/organisms/blocks/BlockPosts';
import { FormEditorQuery } from '@/components/organisms/forms/FormEditor';
import { usePost, usePostMeta } from '@/query/usePosts';
import { InfinityPostsTypes } from '@/utils/constants/types/infinityPosts.types';
import { PostTypes } from '@/utils/constants/types/post.types';

export type PostDetailProps = {
  className?: string;
  data: PostTypes;
  hasNextPage?: boolean;
  fetchNextPage?: () => void;
  isLoading?: boolean;
  isFetchingNextPage: boolean;
  dataComments?: InfinityPostsTypes;
};

const rootStyles = cntl`
  post-detail
`;

export const PostDetail = ({
  className,
  data,
  hasNextPage,
  fetchNextPage,
  isLoading,
  dataComments,
  isFetchingNextPage,
}: PostDetailProps) => {
  const repliesRef = useRef<any>(null);
  const { query } = useRouter();

  useEffect(() => {
    if (repliesRef.current && query.view === 'replies') {
      repliesRef.current.scrollIntoView(true);
      window.scrollBy(0, -80);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [repliesRef.current]);

  return (
    <div className={classNames(rootStyles, className)}>
      <BaseLayout title="Post">
        <BlockBack className="mb-[16px]">Post</BlockBack>

        <BlockPostQuery data={data} isDetail />
        {data?.canReply && (
          <div className="p-24 lg:my-16 bg-white dark:bg-dark lg:rounded-xl">
            <FormEditorQuery
              initialValues={{
                parentPostHash: data?.id,
                type: 'comment',
              }}
              id="reply-editor"
            />
          </div>
        )}

        {!!dataComments?.pages[0]?.data?.length && (
          <div
            ref={repliesRef}
            className="bg-white dark:bg-dark p-[16px] lg:rounded-xl lg:mb-[16px] border-b border-t border-dark/5 dark:border-white/5 lg:border-none"
          >
            <Title icon={<IconComment />}>Replies</Title>
          </div>
        )}
        <BlockPostsQuery
          posts={dataComments}
          fetchNextPage={fetchNextPage}
          hasNextPage={hasNextPage}
          isLoading={isLoading}
          isFetchingNextPage={isFetchingNextPage}
        />
      </BaseLayout>
    </div>
  );
};

export const PostDetailQuery = ({ initialData }: { initialData: any }) => {
  const { data } = usePost('', {
    initialData,
  });
  const {
    data: dataComments,
    isLoading,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
  } = usePostMeta('comment', data?.id);

  return (
    <PostDetail
      data={data}
      dataComments={dataComments}
      fetchNextPage={fetchNextPage}
      hasNextPage={hasNextPage}
      isLoading={isLoading}
      isFetchingNextPage={isFetchingNextPage}
    />
  );
};
