import { ReactNode, useState } from 'react';

import clsx from 'classnames';
import cntl from 'cntl';

import IconArrow from '@/assets/icons/arrow-down.svg';

export type CollapseProps = {
  className?: string;
  children?: string | ReactNode;
  title: string;
};

const rootStyles = cntl`
  collapse

`;

export const Collapse = ({ className, children, title }: CollapseProps) => {
  const [open, setOpen] = useState(false);

  return (
    <div className={clsx(rootStyles, className)}>
      <div
        className="flex justify-between cursor-pointer select-none p-16 hover:text-primary transition font-bold"
        onClick={() => setOpen(!open)}
      >
        {title}
        <IconArrow
          className={clsx(
            'fill-current w-16 min-w-[16px] h-16 transition-transform',
            {
              'rotate-180': open,
            }
          )}
        />
      </div>

      {open && <div className="pb-16 pl-16 pr-16">{children}</div>}
    </div>
  );
};
