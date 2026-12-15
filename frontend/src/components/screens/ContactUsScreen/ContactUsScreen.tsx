import classNames from 'classnames';
import cntl from 'cntl';

import { AuthLayout } from '@/components/layout/AuthLayout';
import { Meta } from '@/components/layout/Meta';

export type ContactUsScreenProps = {
  className?: string;
};

const rootStyles = cntl`
  contact-us-screen
`;

export const ContactUsScreen = ({ className }: ContactUsScreenProps) => {
  return (
    <div className={classNames(rootStyles, className)}>
      <AuthLayout meta={<Meta title="Contact Us" description="Contact Us" />}>
        Contact Us Coming Soon
      </AuthLayout>
    </div>
  );
};
