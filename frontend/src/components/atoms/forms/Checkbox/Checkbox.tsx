import classNames from 'classnames';
import cntl from 'cntl';

export type CheckboxProps = {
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
  flex items-center 
  justify-center 
  w-32
  py-4
`;

export const Checkbox = ({
  className,
  name,
  value,
  id,
  onChange,
  checked,
}: CheckboxProps) => {
  return (
    <label htmlFor={id} className={classNames(rootStyles, className)}>
      <input
        id={id}
        value={value}
        name={name}
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="sr-only peer"
      />

      <div className="cursor-pointer block w-full h-12 peer-checked:bg-primary bg-gray-400 rounded-full shadow-inner transition-colors" />
      <div className="cursor-pointer block peer-checked:translate-x-[22px] absolute w-[18px] h-[18px] bg-white rounded-full shadow -left-[4px] top-[1px] transition-transform" />
    </label>
  );
};
