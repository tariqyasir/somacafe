import IconHome from '@/assets/icons/home.svg';
import IconQuestion from '@/assets/icons/sparkle.svg';
import { ButtonIcon } from '@/components/atoms/buttons/ButtonIcon';
import { Title } from '@/components/atoms/common/Title';
import { BaseLayout } from '@/components/layout/BaseLayout';
import { Meta } from '@/components/layout/Meta';
import { Dropdown } from '@/components/molecules/common/Dropdown';
import { PostNewPosts } from '@/components/molecules/posts/PostNewPosts';
import { BlockPostsQuery } from '@/components/organisms/blocks/BlockPosts';
import { FormEditorQuery } from '@/components/organisms/forms/FormEditor';
import { useFeedPosts } from '@/query/usePosts';
import { useStatus } from '@/query/useStatus';
import { InfinityPostsTypes } from '@/utils/constants/types/infinityPosts.types';

export type HomeScreenTypes = {
  data?: InfinityPostsTypes;
  hasNextPage?: boolean;
  fetchNextPage?: () => void;
  isLoading?: boolean;
  isFetchingNextPage: boolean;
  newPostsCount?: number;
};

export const HomeScreen = ({
  data,
  hasNextPage,
  fetchNextPage,
  isLoading,
  isFetchingNextPage,
  newPostsCount,
}: HomeScreenTypes) => {
  return (
    <BaseLayout
      title="Home"
      meta={<Meta title="Soma Cafe" description="Soma Cafe" />}
    >
      <div className="flex-row bg-white dark:bg-dark p-12 rounded-xl mb-12 hidden lg:flex w-full items-center">
        <div className="w-5/6">
          <Title icon={<IconHome />}>Home</Title>
        </div>
        <div className="w-1/6 justify-items-end">
          <Dropdown
            className="justify-center items-center"
            minWidth={400}
            maxWidth={400}
            trigger={
              <ButtonIcon
                className="justify-end"
                icon={
                  <IconQuestion className="w-[16px] h-[16px] fill-primary dark:fill-white" />
                }
              />
            }
          >
            <div className="w-full dark:bg-dark-lighten bg-white-darken p-16 space-y-16">
              <div className="justify-center items-center">
                <IconQuestion className="w-[32px] h-[32px] fill-primary items-center justify-center" />
              </div>
              <div>
                <Title className="dark:text-white text-primary">
                  Home shows you latest Posts first!!
                </Title>
              </div>
              <div>
                <Title className="dark:text-white text-primary">
                  To see more posts click on Show More under Who To Follow
                </Title>
              </div>
              <div>
                <Title className="dark:text-white text-primary">
                  The feed auto updates every minute
                </Title>
              </div>
            </div>
          </Dropdown>
        </div>
      </div>

      {!!newPostsCount && <PostNewPosts count={newPostsCount} />}
      <div className="p-24 lg:mb-16 border-b border-dark/5 dark:border-white/5 lg:border-none bg-white dark:bg-dark lg:rounded-xl">
        <FormEditorQuery id="main-editor" />
      </div>
      {/* <FormPost className="p-24 mb-16 bg-white dark:bg-dark lg:rounded-xl" /> */}
      <BlockPostsQuery
        posts={data}
        fetchNextPage={fetchNextPage}
        hasNextPage={hasNextPage}
        isLoading={isLoading}
        isFetchingNextPage={isFetchingNextPage}
      />
    </BaseLayout>
  );
};

export default HomeScreen;

export const HomeScreenQuery = () => {
  const { data, fetchNextPage, hasNextPage, isLoading, isFetchingNextPage } =
    useFeedPosts();
  const { data: dataStatus } = useStatus();

  return (
    <HomeScreen
      data={data}
      fetchNextPage={fetchNextPage}
      hasNextPage={hasNextPage}
      isLoading={isLoading}
      isFetchingNextPage={isFetchingNextPage}
      newPostsCount={dataStatus?.posts}
    />
  );
};
