import { ReactNode } from 'react';

import { TitleCMSPages } from '@/components/atoms/typography/TitleCMSPages';
import { AuthLayout } from '@/components/layout/AuthLayout';
import { BaseLayout } from '@/components/layout/BaseLayout';
import { Meta } from '@/components/layout/Meta';
import { BlockAffiliate } from '@/components/organisms/blocks/BlockAffiliate';
import { CMSLastUpdated } from '@/components/organisms/common/CMSLastUpdated';

export type CMSAffiliateScreenProps = {
  children?: string | ReactNode;
  isAuth: boolean;
};

export const CMSAffiliateScreen = ({
  children = <BlockAffiliate />,
  isAuth,
}: CMSAffiliateScreenProps) => {
  if (isAuth) {
    return (
      <BaseLayout
        title="Affiliate Agreement"
        isChildrenBlur
        meta={
          <Meta
            title="Affiliate Agreement"
            description="Affiliate Agreement page"
          />
        }
      >
        <TitleCMSPages className="mb-8">Affiliate Agreement</TitleCMSPages>
        <CMSLastUpdated />
        <BlockAffiliate />
      </BaseLayout>
    );
  }

  return (
    <AuthLayout>
      <TitleCMSPages className="mb-8">Affiliate Agreement</TitleCMSPages>
      <CMSLastUpdated />
      {children}
    </AuthLayout>
  );
};
