import { ReactElement, JSXElementConstructor } from 'react';

import classNames from 'classnames';

export type HelpCenterDeviceUsageProps = {
  className?: string;
  name?: string;
  value?: string;
  checked?: boolean;
  onChange: (e: any) => void;
  Icon?: ReactElement<any, string | JSXElementConstructor<any>>;
  label: string;
};

const labelStyles = `
  relative
  cursor-pointer
  border-solid 
  border-2 
  border-grey 
  dark:bg-dark 
  bg-white 
  block 
  rounded-lg 
  lg:w-[80px] 
  w-full
  justify-center
  items-center
  hover:border-primary
  peer-checked:border-primary
`;
export const HelpCenterDeviceUsage = ({
  className,
  name,
  value,
  onChange,
  checked,
  label,
  Icon,
}: HelpCenterDeviceUsageProps) => {
  return (
    <div className={classNames(className)}>
      <input
        id={value}
        value={value}
        name={name}
        type="radio"
        checked={checked}
        onChange={onChange}
        className="hidden absolute peer"
      />
      <label htmlFor={value} className={labelStyles}>
        <div className="flex flex-col items-center justify-between p-12">
          <div className="justify-center">{Icon}</div>
          <div className="text-[10px] text-center text-primary whitespace-nowrap">
            {label}
          </div>
        </div>
      </label>
    </div>
  );
};
