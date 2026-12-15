import classNames from 'classnames';
import cntl from 'cntl';

export type PaymentPlanHistoryProps = {
  className?: string;
  createdate: string;
  action: string;
  description: string;
  credit: number;
  debit: number;
};

const rootStyles = cntl`
  payment-plan-history
`;

export const PaymentPlanHistory = ({
  className,
  createdate,

  action,
  description,
  credit,
  debit,
}: PaymentPlanHistoryProps) => {
  return (
    <div className={classNames(rootStyles, className)}>
      <div className="flex flex-row w-full justify-between">
        <div className="w-1/5">{createdate}</div>
        <div className="w-1/5">{action}</div>
        <div className="w-1/5">{description}</div>
        <div className="w-1/5">$ {debit}</div>
        <div className="w-1/5">$ - {credit}</div>
      </div>
    </div>
  );
};
