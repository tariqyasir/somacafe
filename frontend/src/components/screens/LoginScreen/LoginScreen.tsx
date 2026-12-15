import classNames from 'classnames';
import cntl from 'cntl';

import { AuthLayout } from '@/components/layout/AuthLayout';
import { Meta } from '@/components/layout/Meta';
import { LoginImageBlock } from '@/components/molecules/blocks/LoginImageBlock';
import { LoginTextBlock } from '@/components/molecules/blocks/LoginTextBlock';

export type LoginProps = {
  className?: string;
};

const rootStyles = cntl`
  login-screen
`;

export const LoginScreen = ({ className }: LoginProps) => {
  return (
    <div className={classNames(rootStyles, className)}>
      <AuthLayout meta={<Meta title="Soma Cafe" description="Soma Cafe" />}>
        <div className="lg:flex w-full relative">
          <div className="p-2 lg:w-2/5 lg:space-y-4 sm:space-y-2">
            <LoginTextBlock></LoginTextBlock>
          </div>
          <div className="p-2 lg:w-3/5 hidden md:block absolute bottom-0 right-0 -mr-18">
            <LoginImageBlock></LoginImageBlock>
          </div>
        </div>
      </AuthLayout>
    </div>
  );
};
