import classNames from 'classnames';
import cntl from 'cntl';

import { PaymentPlanOptionsForm } from '@/components/organisms/Streaming/PaymentPlanOptionsForm';

import { PaymentPlan } from '../PaymentPlan';

export type StreamingCurrentPaymentPlanProps = {
  className?: string;
};

const rootStyles = cntl`
  streaming-current-payment-plan
  border-2
  border-primary
  rounded-xl
  p-[24px]
  w-full
 `;

export const StreamingCurrentPaymentPlan = ({
  className,
}: StreamingCurrentPaymentPlanProps) => {
  return (
    <div className={classNames(rootStyles, className)}>
      <div className="flex flex-row w-full justify-between">
        <div className="w-2/3">
          <PaymentPlan
            isSomaadvertising={false}
            plan={'Free'}
            videostorage={'10 GB'}
            bandwidth={'25 GB'}
            multistream={'1'}
            onscreenguest={'1'}
            isSomabranding={false}
            isTipping={false}
            isOverlays={false}
            isLivechat={false}
            isAddtag={false}
            monthly={0}
            yearly={0}
            isMonthly={false}
          />
        </div>
        <div className="justify-end">
          <PaymentPlanOptionsForm />
        </div>
      </div>
    </div>
  );
};
