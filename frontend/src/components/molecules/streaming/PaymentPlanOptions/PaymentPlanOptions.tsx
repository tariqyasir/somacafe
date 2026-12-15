import { ReactNode } from 'react';

import classNames from 'classnames';
import cntl from 'cntl';

import { Button } from '@/components/atoms/buttons/Button';

export type PaymentPlanOptionsProps = {
  className?: string;
  children: string | ReactNode;
  name?: string;
  value?: string;
  id: string;
  checked?: boolean;
  onChange: (e: any) => void;
};

const rootStyles = cntl`
  relative
  payment-plan-options
  block 
  items-center
`;

export const PaymentPlanOptions = ({
  className,
  name,
  value,
  id,
  onChange,
  checked,
  children,
}: PaymentPlanOptionsProps) => {
  return (
    <label htmlFor={id} className={classNames(rootStyles, className)}>
      <input
        id={id}
        value={value}
        name={name}
        type="radio"
        checked={checked}
        onChange={onChange}
        className="hidden absolute"
      />
      <div className="over:border-primary w-auto hover:bg-gray-100 dark:hover:bg-black-lighten cursor-pointer border-2 border-primary dark:bg-dark bg-white rounded-lg p-[16px]">
        <div className=" h-full lg:min-h-[380px]">{children}</div>
        <div className="content-end items-baseline justify-items-end">
          <Button className="rounded-xl" isDisabled>
            Select Plan
          </Button>
        </div>
      </div>
    </label>
  );
};
