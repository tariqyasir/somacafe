import classNames from 'classnames';
import cntl from 'cntl';

import IconContactUs from '@/assets/icons/contact-us.svg';
import { Title } from '@/components/atoms/common/Title';
import { HelpCenterHeader } from '@/components/molecules/helpcenter/HelpCenterHeader';

import { FormContactUsQuery } from '../../forms/FormContactUs';

export type BlockHelpCenterContactUsProps = {
  className?: string;
};

const rootStyles = cntl`
  block-help-center-contact-us
`;

export const BlockHelpCenterContactUs = ({
  className,
}: BlockHelpCenterContactUsProps) => {
  return (
    <div className={classNames(rootStyles, className)}>
      <div className="flex flex-row w-full text-center mt-[24px]">
        <HelpCenterHeader />
      </div>
      <div className="mt-[24px]">
        <Title>
          All customer service requests should be directed to support@soma.cafe.
          Please login to see our Help Center, if you are not registered and
          would like to join Soma Cafe please complete the form below:
        </Title>
      </div>
      <div className="mt-[24px]">
        <Title icon={<IconContactUs />} className="text-primary">
          Contact Us
        </Title>
      </div>
      <div className="mt-[24px]">
        <FormContactUsQuery />
      </div>
    </div>
  );
};
