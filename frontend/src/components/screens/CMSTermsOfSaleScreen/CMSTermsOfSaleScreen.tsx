import { ReactNode } from 'react';

import { TitleCMSPages } from '@/components/atoms/typography/TitleCMSPages';
import { AuthLayout } from '@/components/layout/AuthLayout';
import { BaseLayout } from '@/components/layout/BaseLayout';
import { Meta } from '@/components/layout/Meta';
import { BlockTermsOfSale } from '@/components/organisms/blocks/BlockTermsOfSale';
import { CMSLastUpdated } from '@/components/organisms/common/CMSLastUpdated';

export type CMSTermsOfSaleScreenProps = {
  children?: string | ReactNode;
  isAuth: boolean;
};

export const CMSTermsOfSaleScreen = ({
  children = <BlockTermsOfSale />,
  isAuth,
}: CMSTermsOfSaleScreenProps) => {
  if (isAuth) {
    return (
      <BaseLayout
        title="Terms of Sale"
        isChildrenBlur
        meta={<Meta title="Terms of Sale" description="Terms of Sale page" />}
      >
        <div className="rounded-xl bg-white dark:bg-dark p-[16px]">
          <TitleCMSPages className="mb-8">Terms of Sale</TitleCMSPages>
          <CMSLastUpdated />
          <BlockTermsOfSale />
        </div>
      </BaseLayout>
    );
  }

  return (
    <AuthLayout>
      <TitleCMSPages className="mb-8">Terms of Sale</TitleCMSPages>
      <CMSLastUpdated />
      {children}
    </AuthLayout>
  );
};
