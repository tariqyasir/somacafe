import { ReactNode } from 'react';

import classNames from 'classnames';
import cntl from 'cntl';

import IconContact from '@/assets/icons/contact-us.svg';
import { Button } from '@/components/atoms/buttons/Button';

export type BlockContactUsProps = {
  className?: string;
  children?: string | ReactNode;
};

const rootStyles = cntl`
  block-contact-us
  space-y-[24px]
  mb-24
`;

export const BlockContactUs = ({ className }: BlockContactUsProps) => {
  return (
    <div className={classNames(rootStyles, className)}>
      <div>
        For inquiries, suggestions, or any other assistance, please don&apos;t
        hesitate to reach out to us via email at:
      </div>
      <div>
        <Button
          category="primary"
          className="rounded-[5px]"
          to="mailto:support@soma.cafe"
          iconAfter={<IconContact />}
        >
          support@soma.cafe
        </Button>
      </div>
      <div>
        We value your feedback and are committed to providing timely and helpful
        responses to all queries. Whether it&apos;s a question about our
        services, a partnership proposal, or any general information you seek,
        our team is here to assist you.
      </div>

      <div>
        Thank you for choosing Soma Cafe! We look forward to hearing from you.
      </div>
    </div>
  );
};
