import { FunctionComponent, ReactNode } from 'react';

import { AuthLayout } from '@/components/layout/AuthLayout';
import { Meta } from '@/components/layout/Meta';
import {
  FormReset,
  FormResetProps,
} from '@/components/organisms/forms/FormReset';

export type ResetScreenProps = {
  className?: string;
  children?: string | ReactNode;
};

export const ResetScreen: FunctionComponent<FormResetProps> = (props) => {
  return (
    <AuthLayout
      isLoginButton
      meta={<Meta title="Reset" description="Reset page" />}
    >
      <FormReset {...props} />
    </AuthLayout>
  );
};
