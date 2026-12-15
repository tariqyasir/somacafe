import { ReactNode } from 'react';

import { TitleCMSPages } from '@/components/atoms/typography/TitleCMSPages';
import { AuthLayout } from '@/components/layout/AuthLayout';
import { BaseLayout } from '@/components/layout/BaseLayout';
import { Meta } from '@/components/layout/Meta';
import { BlockCopyright } from '@/components/organisms/blocks/BlockCopyright';
import { CMSLastUpdated } from '@/components/organisms/common/CMSLastUpdated';

export type CMSCopyrightScreenProps = {
  children?: string | ReactNode;
  isAuth: boolean;
};

export const CMSCopyrightScreen = ({
  children = <BlockCopyright />,
  isAuth,
}: CMSCopyrightScreenProps) => {
  if (isAuth) {
    return (
      <BaseLayout
        title="Copyright Policy"
        isChildrenBlur
        meta={
          <Meta title="Copyright Policy" description="Copyright Policy page" />
        }
      >
        <TitleCMSPages className="mb-8">Copyright Policy</TitleCMSPages>
        <CMSLastUpdated />
        <BlockCopyright />
      </BaseLayout>
    );
  }

  return (
    <AuthLayout>
      <TitleCMSPages className="mb-8">Copyright Policy</TitleCMSPages>
      <CMSLastUpdated />
      {children}
    </AuthLayout>
  );
};
