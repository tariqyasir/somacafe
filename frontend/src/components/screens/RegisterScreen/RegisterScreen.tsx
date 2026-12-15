import { FC } from 'react';

import { AuthLayout } from '@/components/layout/AuthLayout';
import { Meta } from '@/components/layout/Meta';

export const RegisterScreen: FC = () => {
  return (
    <AuthLayout
      isLoginButton
      meta={<Meta title="Register" description="Register page" />}
    />
  );
};

export default RegisterScreen;
