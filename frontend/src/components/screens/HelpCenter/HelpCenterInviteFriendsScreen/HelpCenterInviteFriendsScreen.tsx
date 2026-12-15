import { ReactNode } from 'react';

import IconHelpCenter from '@/assets/icons/help-center.svg';
import { Title } from '@/components/atoms/common/Title';
import { BaseLayout } from '@/components/layout/BaseLayout';
import { CmsLayout } from '@/components/layout/CmsLayout';
import { Meta } from '@/components/layout/Meta';
import { CMSLastUpdated } from '@/components/organisms/common/CMSLastUpdated';
import { BlockHelpCenterInviteFriends } from '@/components/organisms/helpcenter/BlockHelpCenterInviteFriends';

export type HelpCenterInviteFriendsScreenProps = {
  className?: string;
  children?: string | ReactNode;
  isAuth: boolean;
};

export const HelpCenterInviteFriendsScreen = ({
  children = <BlockHelpCenterInviteFriends />,
  isAuth,
}: HelpCenterInviteFriendsScreenProps) => {
  if (isAuth) {
    return (
      <BaseLayout
        title="Help center / Invite friends"
        isChildrenBlur
        meta={
          <Meta
            title="Help Center Invite Friends"
            description="Invite Friends page"
          />
        }
      >
        <Title icon={<IconHelpCenter />} className="mb-8">
          Help Center - Invite Friends
        </Title>
        <CMSLastUpdated />

        <BlockHelpCenterInviteFriends />
      </BaseLayout>
    );
  }

  return (
    <CmsLayout>
      <Title icon={<IconHelpCenter />} className="mb-8">
        Help Center - Invite Friends
      </Title>
      <CMSLastUpdated />
      {children}
    </CmsLayout>
  );
};
