import { FunctionComponent } from 'react';

import { useRouter } from 'next/router';

import IconMarkRead from '@/assets/icons/mark-read.svg';
import IconNotification from '@/assets/icons/notification-bell.svg';
import { ButtonIcon } from '@/components/atoms/buttons/ButtonIcon';
import { Title } from '@/components/atoms/common/Title';
import { BaseLayout } from '@/components/layout/BaseLayout';
import { Meta } from '@/components/layout/Meta';
import { NotificationsQuery } from '@/components/organisms/notifications/Notifications';
import { useNotificationsActions } from '@/query/useNotifications';

export type NotificationsScreenProps = {
  className?: string;
};

export const NotificationsScreen: FunctionComponent<
  NotificationsScreenProps
> = () => {
  const router = useRouter();
  const { markAllRead } = useNotificationsActions();
  const handleMarkAllRead = async () => {
    markAllRead.mutateAsync().then(() => {
      router.push('/');
    });
  };
  return (
    <BaseLayout
      title="Notifications"
      meta={<Meta title="Notifications" description="Notifications page" />}
    >
      <div className="bg-white dark:bg-dark p-[16px] rounded-xl mb-[16px] hidden lg:flex justify-between">
        <Title icon={<IconNotification />}>Notifications</Title>
        <ButtonIcon onClick={handleMarkAllRead} icon={<IconMarkRead />} />
      </div>
      <NotificationsQuery />
    </BaseLayout>
  );
};

export default NotificationsScreen;
