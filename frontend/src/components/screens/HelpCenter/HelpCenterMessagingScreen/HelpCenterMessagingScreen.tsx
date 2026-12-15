import { ReactNode } from 'react';

import IconHelpCenter from '@/assets/icons/help-center.svg';
import { Title } from '@/components/atoms/common/Title';
import { BaseLayout } from '@/components/layout/BaseLayout';
import { CmsLayout } from '@/components/layout/CmsLayout';
import { Meta } from '@/components/layout/Meta';
import { CMSLastUpdated } from '@/components/organisms/common/CMSLastUpdated';
import { BlockHelpCenterMessaging } from '@/components/organisms/helpcenter/BlockHelpCenterMessaging';

export type HelpCenterMessagingScreenProps = {
  className?: string;
  children?: string | ReactNode;
  isAuth: boolean;
};

export const HelpCenterMessagingScreen = ({
  children = <BlockHelpCenterMessaging />,
  isAuth,
}: HelpCenterMessagingScreenProps) => {
  if (isAuth) {
    return (
      <BaseLayout
        title="Help center / Messaging"
        isChildrenBlur
        meta={
          <Meta title="Help Center Messaging" description="Messaging page" />
        }
      >
        <Title icon={<IconHelpCenter />} className="mb-8">
          Help Center - Messaging
        </Title>
        <CMSLastUpdated />

        <BlockHelpCenterMessaging />
      </BaseLayout>
    );
  }

  return (
    <CmsLayout>
      <Title icon={<IconHelpCenter />} className="mb-8">
        Help Center - Messaging
      </Title>
      <CMSLastUpdated />
      {children}
    </CmsLayout>
  );
};
