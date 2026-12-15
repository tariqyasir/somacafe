import { FunctionComponent } from 'react';

import { AuthLayout } from '@/components/layout/AuthLayout';
import { Meta } from '@/components/layout/Meta';
import {
  FormForgot,
  FormForgotProps,
} from '@/components/organisms/forms/FormForgot';

export const ForgotScreen: FunctionComponent<FormForgotProps> = (props) => {
  return (
    <AuthLayout
      isLoginButton
      meta={<Meta title="Reset" description="Reset page" />}
    >
      <FormForgot {...props} />
    </AuthLayout>
  );
};
