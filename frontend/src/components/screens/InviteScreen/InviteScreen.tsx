import { BaseLayout } from '@/components/layout/BaseLayout';
import { Meta } from '@/components/layout/Meta';
import { FormInviteFriendsQuery } from '@/components/organisms/forms/FormInviteFriends';

export const InviteScreen = () => {
  return (
    <BaseLayout
      title="Invite friends"
      isFilledBackground
      meta={<Meta title="Invite" description="Invite page" />}
    >
      <div className="p-[16px]">
        <FormInviteFriendsQuery />
      </div>
    </BaseLayout>
  );
};
