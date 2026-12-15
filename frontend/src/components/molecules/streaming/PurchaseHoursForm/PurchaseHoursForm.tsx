import classNames from 'classnames';
import cntl from 'cntl';

import { Radiobox } from '@/components/atoms/forms/Radiobox';

export type PurchaseHoursFormProps = {
  className?: string;
  name: string;
  value: string;
};

const rootStyles = cntl`
  purchase-hours-form
`;

export const PurchaseHoursForm = ({
  className,
  name,
  value,
}: PurchaseHoursFormProps) => {
  return (
    <div className={classNames(rootStyles, className)}>
      <div className="flex flex-row space-x-[16px]">
        <div>
          <Radiobox onChange={() => {}} id={value} />
        </div>
        <div>{name}</div>
      </div>
    </div>
  );
};
