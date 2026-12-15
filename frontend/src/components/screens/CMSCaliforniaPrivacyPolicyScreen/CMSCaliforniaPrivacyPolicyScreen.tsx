import { ReactNode } from 'react';

import { TitleCMSPages } from '@/components/atoms/typography/TitleCMSPages';
import { AuthLayout } from '@/components/layout/AuthLayout';
import { BaseLayout } from '@/components/layout/BaseLayout';
import { Meta } from '@/components/layout/Meta';
import { BlockCaliforniaPrivacyPolicy } from '@/components/organisms/blocks/BlockCaliforniaPrivacyPolicy';
import { CMSLastUpdated } from '@/components/organisms/common/CMSLastUpdated';

export type CMSCaliforniaPrivacyPolicyScreenProps = {
  children?: string | ReactNode;
  isAuth: boolean;
};

export const CMSCaliforniaPrivacyPolicyScreen = ({
  children = <BlockCaliforniaPrivacyPolicy />,
  isAuth,
}: CMSCaliforniaPrivacyPolicyScreenProps) => {
  if (isAuth) {
    return (
      <BaseLayout
        title="California Privacy Policy"
        isChildrenBlur
        meta={
          <Meta
            title="California Privacy Policy"
            description="California Privacy Policy page"
          />
        }
      >
        <TitleCMSPages className="mb-8">
          California Privacy Policy
        </TitleCMSPages>
        <CMSLastUpdated />
        <BlockCaliforniaPrivacyPolicy />
      </BaseLayout>
    );
  }

  return (
    <AuthLayout>
      <TitleCMSPages className="mb-8">California Privacy Policy</TitleCMSPages>
      <CMSLastUpdated />
      {children}
    </AuthLayout>
  );
};
