import classNames from 'classnames';
import cntl from 'cntl';

import IconSomaCoins from '@/assets/icons/payments.svg';

export type RadioBoxPaymentTiersProps = {
  className?: string;
  name?: string;
  value?: string;
  id: string;
  checked?: boolean;
  onChange: (e: any) => void;
};

const rootStyles = cntl`
  relative
  checkbox
  cursor-pointer
  border-solid 
  border-2 
  border-grey 
  dark:bg-dark 
  bg-white 
  block 
  rounded-lg 
  lg:w-[100px] 
  w-auto
  hover:border-primary

`;

export const RadioBoxPaymentTiers = ({
  className,
  name,
  value,
  id,
  onChange,
  checked,
}: RadioBoxPaymentTiersProps) => {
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
      <div className="flex flex-row w-full items-center p-4">
        <div className="w-1/2">
          <IconSomaCoins className="fill-primary h-[14px] lg:h-[32px] max-w-full w-auto m-auto mb-8" />
        </div>
        <div>
          <div className="w-1/2">
            <span className="text-xl">$</span>
            <strong className="text-xl">{value}</strong>
          </div>
          <div></div>
        </div>
      </div>
    </label>
  );
};
