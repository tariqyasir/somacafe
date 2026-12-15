import { MessangerLayout } from '@/components/layout/MessangerLayout';
import { Meta } from '@/components/layout/Meta';
import { MessangerRoomsQuery } from '@/components/organisms/messanger/MessangerRooms';
import { MessangerSettings } from '@/components/organisms/messanger/MessangerSettings';

export const MessangerSettingsScreen = () => {
  return (
    <MessangerLayout
      title="Messaging settings"
      meta={<Meta title="Messasing" description="Messaging page" />}
    >
      <MessangerRoomsQuery className="hidden lg:block w-full max-w-[400px] pr-16" />
      <MessangerSettings className="p-24">Coming soon...</MessangerSettings>
    </MessangerLayout>
  );
};
