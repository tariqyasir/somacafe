import { MessangerLayout } from '@/components/layout/MessangerLayout';
import { Meta } from '@/components/layout/Meta';
import { MessangerGroupInfoQuery } from '@/components/organisms/messanger/MessangerGroupInfo';
import { MessangerRoomsQuery } from '@/components/organisms/messanger/MessangerRooms';

export const MessangerGroupInfoScreen = () => {
  return (
    <MessangerLayout
      title="Group info"
      meta={<Meta title="Messasing" description="Messaging page" />}
    >
      <MessangerRoomsQuery className="hidden lg:block w-full max-w-[400px] pr-16" />
      <MessangerGroupInfoQuery className="lg:pl-24" />
    </MessangerLayout>
  );
};
