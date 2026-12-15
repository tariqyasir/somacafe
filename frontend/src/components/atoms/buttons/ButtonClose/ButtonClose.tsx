import clsx from 'classnames';
import cntl from 'cntl';

import IconClose from '@/assets/icons/close-circle.svg';

export type ButtonCloseProps = {
  className?: string;
  onClick?: (e: any) => void;
};

const rootStyles = cntl`
  button-close
  inline-flex
  p-8
  cursor-pointer
  group
`;

export const ButtonClose = ({ className, onClick }: ButtonCloseProps) => {
  return (
    <div className={clsx(rootStyles, className)} onClick={onClick}>
      <IconClose className="fill-current group-hover:text-primary text-dark dark:text-white w-16 h-16" />
    </div>
  );
};

export default ButtonClose;
