import IconProfile from '@/assets/icons/profile.svg';
import { Title } from '@/components/atoms/common/Title';
import { BaseLayout } from '@/components/layout/BaseLayout';
import { Meta } from '@/components/layout/Meta';
import { BlockProfile } from '@/components/organisms/blocks/BlockProfile';
import { BlockUsers } from '@/components/organisms/blocks/BlockUsers';
import { useProfile } from '@/query/useProfile';
import { useFollowing } from '@/query/useWhoToFollow';
import { InfinityUsersTypes } from '@/utils/constants/types/infinityUsers.types';
import { UserTypes } from '@/utils/constants/types/user.types';

export type Props = {
  user: UserTypes;
  mine?: boolean;
  data?: InfinityUsersTypes;
  hasNextPage?: boolean;
  fetchNextPage?: () => void;
  isLoading?: boolean;
};

export const FollowingScreen = ({
  user,
  mine,
  data,
  fetchNextPage,
  hasNextPage,
  isLoading,
}: Props) => {
  return (
    <BaseLayout
      title={`${user?.displayName || ''} following`}
      meta={<Meta title="Profile" description="Profile" />}
    >
      <BlockProfile user={user} mine={mine} />
      <Title
        className="dark:bg-dark-lighten bg-lightgrey mb-6 p-12 rounded-lg decoration-1  border-b-2 border-b-primary"
        icon={<IconProfile />}
      >
        Following
      </Title>
      <div className="bg-white dark:bg-dark lg:rounded-xl p-16">
        <BlockUsers
          data={data}
          fetchNextPage={fetchNextPage}
          hasNextPage={hasNextPage}
          isLoading={isLoading}
        />
      </div>
    </BaseLayout>
  );
};

export const FollowingScreenQuery = ({ mine }: { mine?: boolean }) => {
  const { data: dataProfile } = useProfile();
  const {
    data: dataFollowing,
    hasNextPage,
    fetchNextPage,
    isLoading,
  } = useFollowing();
  return (
    <FollowingScreen
      user={dataProfile}
      mine={mine}
      data={dataFollowing}
      isLoading={isLoading}
      hasNextPage={hasNextPage}
      fetchNextPage={fetchNextPage}
    />
  );
};
