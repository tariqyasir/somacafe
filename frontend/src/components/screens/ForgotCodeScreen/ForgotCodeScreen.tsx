import { FunctionComponent, ReactNode } from 'react';

import { AuthLayout } from '@/components/layout/AuthLayout';
import { Meta } from '@/components/layout/Meta';
import {
  FormForgotCode,
  FormForgotCodeProps,
} from '@/components/organisms/forms/FormForgotCode';

export type ForgotCodeScreenProps = {
  className?: string;
  children?: string | ReactNode;
};

export const ForgotCodeScreen: FunctionComponent<FormForgotCodeProps> = (
  props
) => {
  return (
    <AuthLayout
      isLoginButton
      meta={<Meta title="Reset" description="Reset page" />}
    >
      <FormForgotCode {...props} />
    </AuthLayout>
  );
};
