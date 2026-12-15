import clsx from 'classnames';
import cntl from 'cntl';

import IconHome from '@/assets/icons/back-arrow.svg';
import IconBilling from '@/assets/icons/payments.svg';
import IconPayments from '@/assets/icons/transactions.svg';
import { Button } from '@/components/atoms/buttons/Button';
import paths from '@/utils/constants/paths.constants';

export type StreamingBillingNavigationProps = {
  className?: string;
  active?: 'billings' | 'payments';
};

const rootStyles = cntl`
  streaming-navigation
  relative
  space-y-[20px]
  p-[12px]
  items-center
  w-full
`;

export const StreamingBillingNavigation = ({
  className,
  active,
}: StreamingBillingNavigationProps) => {
  return (
    <div className={clsx(rootStyles, className)}>
      <div className="flex flex-row w-full space-x-16 rounded-xl shadow-xl dark:bg-gradient-to-r dark:from-dark dark:to-black p-10">
        <div>
          <Button
            to={paths.streamhome}
            className="rounded-xl"
            iconBefore={<IconHome />}
          >
            Back
          </Button>
        </div>
        <div>
          <Button
            category={
              active === 'billings' ? 'settingsbuttonactive' : 'settingsbutton'
            }
            isDisabled={active === 'billings'}
            to={paths.streambilling}
            className="rounded-xl"
            iconBefore={<IconBilling />}
          >
            Billing
          </Button>
        </div>
        <div>
          <Button
            category={
              active === 'payments' ? 'settingsbuttonactive' : 'settingsbutton'
            }
            isDisabled
            to={paths.streampayments}
            className="rounded-xl"
            iconBefore={<IconPayments />}
          >
            Payments
          </Button>
        </div>
      </div>
    </div>
  );
};

export default StreamingBillingNavigation;
