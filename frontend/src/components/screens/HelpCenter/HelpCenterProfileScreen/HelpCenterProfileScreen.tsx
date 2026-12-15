import { ReactNode } from 'react';

import IconHelpCenter from '@/assets/icons/help-center.svg';
import { Title } from '@/components/atoms/common/Title';
import { BaseLayout } from '@/components/layout/BaseLayout';
import { CmsLayout } from '@/components/layout/CmsLayout';
import { Meta } from '@/components/layout/Meta';
import { CMSLastUpdated } from '@/components/organisms/common/CMSLastUpdated';
import { BlockHelpCenterProfile } from '@/components/organisms/helpcenter/BlockHelpCenterProfile';

export type HelpCenterProfileScreenProps = {
  className?: string;
  children?: string | ReactNode;
  isAuth: boolean;
};

export const HelpCenterProfileScreen = ({
  children = <BlockHelpCenterProfile />,
  isAuth,
}: HelpCenterProfileScreenProps) => {
  if (isAuth) {
    return (
      <BaseLayout
        title="Help center / Profile"
        isChildrenBlur
        meta={<Meta title="Help Center Profile" description="Profile page" />}
      >
        <Title icon={<IconHelpCenter />} className="mb-8">
          Help Center - Profile
        </Title>
        <CMSLastUpdated />

        <BlockHelpCenterProfile />
      </BaseLayout>
    );
  }

  return (
    <CmsLayout>
      <Title icon={<IconHelpCenter />} className="mb-8">
        Help Center - Profile
      </Title>
      <CMSLastUpdated />
      {children}
    </CmsLayout>
  );
};
