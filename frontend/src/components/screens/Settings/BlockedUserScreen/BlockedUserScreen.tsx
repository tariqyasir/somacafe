import { Spinner } from '@/components/atoms/common/Spinner';
import { Meta } from '@/components/layout/Meta';
import { SettingsLayout } from '@/components/layout/SettingsLayout';
import {
  BlockUser,
  BlockUserProps,
} from '@/components/molecules/blocks/BlockUser';
import { useInfiniteComponent } from '@/utils/hooks/useInfiniteComponent';

import { useBlockedUsers, useBlockToggle } from './data/useBlockedUsers';
import { IBlockedData, IBlockedInfinitePages } from './types/blocked-users';

export type BlockedUserScreenProps = {
  initialData?: IBlockedInfinitePages;
};

const UserBlock = (props: BlockUserProps) => {
  const blockToggle = useBlockToggle();
  return (
    <BlockUser
      isLoading={blockToggle.isLoading}
      isBlocking={
        blockToggle.data === undefined ||
        blockToggle.data.message === 'Blocked User'
      }
      onBlock={(username) => {
        blockToggle.mutateAsync(username);
      }}
      {...props}
    />
  );
};

export const BlockedUserScreen = ({ initialData }: BlockedUserScreenProps) => {
  const { data, isLoading, fetchNextPage, hasNextPage } = useBlockedUsers({
    initialData,
  });
  const Trigger = useInfiniteComponent(fetchNextPage, hasNextPage);

  return (
    <SettingsLayout
      meta={<Meta title="Blocked Users" description="Blocked Users" />}
      active="privacy"
      title="Blocked Users"
      isBack
    >
      {isLoading && <Spinner />}
      {data?.pages.map((page) => (
        <div className="space-y-16" key={`${page.nextCursor}`}>
          {page?.data?.map((item: IBlockedData) => {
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

export default BlockedUserScreen;
