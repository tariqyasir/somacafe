import classNames from 'classnames';
import cntl from 'cntl';

import { AuthLayout } from '@/components/layout/AuthLayout';
import { Meta } from '@/components/layout/Meta';

export type PricingScreenProps = {
  className?: string;
};

const rootStyles = cntl`
  pricing-screen
`;

export const PricingScreen = ({ className }: PricingScreenProps) => {
  return (
    <div className={classNames(rootStyles, className)}>
      <AuthLayout meta={<Meta title="Pricing" description="Pricing" />}>
        Pricing Coming Soon
      </AuthLayout>
    </div>
  );
};
