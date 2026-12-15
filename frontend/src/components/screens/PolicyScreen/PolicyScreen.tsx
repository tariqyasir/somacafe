import { ReactNode } from 'react';

import { AuthLayout } from '@/components/layout/AuthLayout';
import { BaseLayout } from '@/components/layout/BaseLayout';
import { Meta } from '@/components/layout/Meta';

export type PolicyScreenProps = {
  title: string;
  isAuth: boolean;
  children: ReactNode | string;
};

export const PolicyScreen = ({
  title,
  isAuth,
  children,
}: PolicyScreenProps) => {
  if (isAuth) {
    return (
      <BaseLayout
        title="Policy"
        isChildrenBlur
        meta={<Meta title={title} description="Policy page" />}
      >
        {children}
      </BaseLayout>
    );
  }
  return <AuthLayout>{children}</AuthLayout>;
};
