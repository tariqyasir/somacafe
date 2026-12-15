import classNames from 'classnames';
import cntl from 'cntl';

import IconDown from '@/assets/icons/arrow-down.svg';

import { MessageError } from '../../common/MessageError';

export type SelectProps = {
  className?: string;
  onChange: (e: any) => void;
  id: string;
  value: string | number;
  options: OptionsType[];
  name: string;
  label: string;
  disabled?: boolean;
  error?: string | boolean;
};

export type OptionsType = {
  label: string | number;
  value: string | number;
};

const rootStyles = cntl`
  select
  relative
  w-full
`;

export const Select = ({
  className,
  onChange,
  id,
  value,
  options,
  name,
  label,
  disabled,
  error,
}: SelectProps) => {
  return (
    <div className={classNames(rootStyles, className)}>
      <select
        className="h-[45px] pt-3 appearance-none w-full px-16 peer rounded-full border focus:border-primary bg-white-darken text-dark"
        onChange={onChange}
        value={value}
        name={name}
        id={id}
        disabled={disabled}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <label
        htmlFor={id}
        className={
          'absolute top-1 left-[16px] text-xs text-dark peer-focus:text-primary'
        }
      >
        {label}
      </label>
      <IconDown className="pointer-events-none absolute right-[16px] bottom-0 my-auto top-0 fill-current w-[12px] h-[12px] peer-focus:text-primary text-dark" />

      {error && typeof error === 'string' && (
        <MessageError>{error}</MessageError>
      )}
    </div>
  );
};
