import { Spinner } from '@/components/atoms/common/Spinner';
import { Meta } from '@/components/layout/Meta';
import { SettingsLayout } from '@/components/layout/SettingsLayout';
import {
  BlockUser,
  BlockUserProps,
} from '@/components/molecules/blocks/BlockUser';
import { useInfiniteComponent } from '@/utils/hooks/useInfiniteComponent';

import { useMutedUsers, useMuteToggle } from './data/useMutedUsers';
import { IMutedData, IMutedInfinitePages } from './types/muted-users';

export type MutedUserScreenProps = {
  initialData?: IMutedInfinitePages;
};

const UserBlock = (props: BlockUserProps) => {
  const muteToggle = useMuteToggle();
  return (
    <BlockUser
      isLoading={muteToggle.isLoading}
      isMuting={
        muteToggle.data === undefined ||
        muteToggle.data.message === 'Muted User'
      }
      onMute={(username) => {
        muteToggle.mutateAsync(username);
      }}
      {...props}
    />
  );
};

export const MutedUserScreen = ({ initialData }: MutedUserScreenProps) => {
  const { data, isLoading, fetchNextPage, hasNextPage } = useMutedUsers({
    initialData,
  });
  const Trigger = useInfiniteComponent(fetchNextPage, hasNextPage);

  return (
    <SettingsLayout
      meta={<Meta title="Muted Users" description="Muted Users" />}
      active="privacy"
      title="Muted Users"
      isBack
    >
      {isLoading && <Spinner />}
      {data?.pages.map((page) => (
        <div className="space-y-16" key={`${page.nextCursor}`}>
          {page?.data?.map((item: IMutedData) => {
            return (
              <UserBlock
                key={item.username}
                image={item.ava_src}
                name={item.username}
                id={item.username}
                username={item.displayName}
              />
            );
          })}
        </div>
      ))}
      <Trigger />
    </SettingsLayout>
  );
};

export default MutedUserScreen;
