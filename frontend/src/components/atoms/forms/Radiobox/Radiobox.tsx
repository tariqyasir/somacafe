import classNames from 'classnames';
import cntl from 'cntl';

export type RadioboxProps = {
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

`;

export const Radiobox = ({
  className,
  name,
  value,
  id,
  onChange,
  checked,
}: RadioboxProps) => {
  return (
    <label htmlFor={id} className={classNames(rootStyles, className)}>
      <input
        id={id}
        value={value}
        name={name}
        type="radio"
        checked={checked}
        onChange={onChange}
        className=""
      />
    </label>
  );
};
