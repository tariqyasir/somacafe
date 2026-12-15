import { Meta } from '@/components/layout/Meta';
import { SettingsLayout } from '@/components/layout/SettingsLayout';
import { SettingsNotificationsFormQuery } from '@/components/screens/Settings/NotificationScreen/ui/SettingsNotificationsForm';

export const NotificationScreen = () => {
  return (
    <SettingsLayout
      meta={
        <Meta title="Notification Setup" description="Notification Setup" />
      }
      active="notifications"
      title="Notifications"
    >
      <SettingsNotificationsFormQuery />
    </SettingsLayout>
  );
};

export default NotificationScreen;
