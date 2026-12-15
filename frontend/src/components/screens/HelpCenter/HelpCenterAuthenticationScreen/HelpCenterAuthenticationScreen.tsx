import { ReactNode } from 'react';

import IconHelpCenter from '@/assets/icons/help-center.svg';
import { Title } from '@/components/atoms/common/Title';
import { BaseLayout } from '@/components/layout/BaseLayout';
import { CmsLayout } from '@/components/layout/CmsLayout';
import { Meta } from '@/components/layout/Meta';
import { CMSLastUpdated } from '@/components/organisms/common/CMSLastUpdated';
import { BlockHelpCenterAutentication } from '@/components/organisms/helpcenter/BlockHelpCenterAutentication';

export type HelpCenterAuthenticationScreenProps = {
  className?: string;
  children?: string | ReactNode;
  isAuth: boolean;
};

export const HelpCenterAuthenticationScreen = ({
  children = <BlockHelpCenterAutentication />,
  isAuth,
}: HelpCenterAuthenticationScreenProps) => {
  if (isAuth) {
    return (
      <BaseLayout
        title="Help center / Authentication"
        isChildrenBlur
        meta={
          <Meta
            title="Help Center Authentication"
            description="Authentication page"
          />
        }
      >
        <Title icon={<IconHelpCenter />} className="mb-8">
          Help Center - Authentication
        </Title>
        <CMSLastUpdated />
        <BlockHelpCenterAutentication />
      </BaseLayout>
    );
  }

  return (
    <CmsLayout>
      <Title icon={<IconHelpCenter />} className="mb-8">
        Help Center - Authentication
      </Title>
      <CMSLastUpdated />
      {children}
    </CmsLayout>
  );
};
