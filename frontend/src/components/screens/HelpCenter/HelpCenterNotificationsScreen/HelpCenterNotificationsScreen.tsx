import { ReactNode } from 'react';

import IconHelpCenter from '@/assets/icons/help-center.svg';
import { Title } from '@/components/atoms/common/Title';
import { BaseLayout } from '@/components/layout/BaseLayout';
import { CmsLayout } from '@/components/layout/CmsLayout';
import { Meta } from '@/components/layout/Meta';
import { CMSLastUpdated } from '@/components/organisms/common/CMSLastUpdated';
import { BlockHelpCenterNotifications } from '@/components/organisms/helpcenter/BlockHelpCenterNotifications';

export type HelpCenterNotificationsScreenProps = {
  className?: string;
  children?: string | ReactNode;
  isAuth: boolean;
};

export const HelpCenterNotificationsScreen = ({
  children = <BlockHelpCenterNotifications />,
  isAuth,
}: HelpCenterNotificationsScreenProps) => {
  if (isAuth) {
    return (
      <BaseLayout
        title="Help center / Notifications"
        isChildrenBlur
        meta={
          <Meta
            title="Help Center Notifications"
            description="Notifications page"
          />
        }
      >
        <Title icon={<IconHelpCenter />} className="mb-8">
          Help Center - Notifications
        </Title>
        <CMSLastUpdated />

        <BlockHelpCenterNotifications />
      </BaseLayout>
    );
  }

  return (
    <CmsLayout>
      <Title icon={<IconHelpCenter />} className="mb-8">
        Help Center - Notifications
      </Title>
      <CMSLastUpdated />
      {children}
    </CmsLayout>
  );
};
