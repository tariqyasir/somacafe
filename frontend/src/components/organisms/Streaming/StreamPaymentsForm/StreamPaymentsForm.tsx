import classNames from 'classnames';
import cntl from 'cntl';

import IconCurrentPlan from '@/assets/icons/transactions.svg';
import { Title } from '@/components/atoms/common/Title';
import { SettingsHorizontalLine } from '@/components/atoms/typography/SettingsHorizontalLine';
import { StreamingBillingNavigation } from '@/components/molecules/navigation/StreamingBillingNavigation';
import { PaymentPlanHistory } from '@/components/molecules/streaming/PaymentPlanHistory';

export type StreamPaymentsFormProps = {
  className?: string;
};

const rootStyles = cntl`
  stream-payments-form
  w-full

`;

export const StreamPaymentsForm = ({ className }: StreamPaymentsFormProps) => {
  return (
    <div className={classNames(rootStyles, className)}>
      <StreamingBillingNavigation active="payments" />
      <div className="w-full lg:p-[24px] space-y-[24px]">
        <Title icon={<IconCurrentPlan />}>Your Payments</Title>

        <div className="flex flex-row w-full justify-between dark:bg-dark bg-white-darken-2 lg:py-[24px] rounded-xl lg:text-lg text-xs p-12">
          <div className="w-1/5">DATE</div>
          <div className="w-1/5">TRANSACTION</div>
          <div className="w-1/5">DESCRIPTION</div>
          <div className="w-1/5">DEBIT</div>
          <div className="w-1/5">CREDIT</div>
        </div>
        <PaymentPlanHistory
          createdate={'29 April 2022 13:11'}
          action={'Payment'}
          description={'Basic Plan'}
          credit={0}
          debit={25}
        />

        <SettingsHorizontalLine />
        <PaymentPlanHistory
          createdate={'29 April 2022 13:11'}
          action={'Refund'}
          description={'Basic Plan'}
          credit={25}
          debit={0}
        />

        <SettingsHorizontalLine />
      </div>
    </div>
  );
};
