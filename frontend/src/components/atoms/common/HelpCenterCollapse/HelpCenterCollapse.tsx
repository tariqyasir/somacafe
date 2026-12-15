import { ReactNode, useState } from 'react';

import clsx from 'classnames';
import cntl from 'cntl';

import IconArrow from '@/assets/icons/arrow-down.svg';

export type HelpCenterCollapseProps = {
  className?: string;
  children?: string | ReactNode;
  title: string;
  pretitle?: string;
  posttitle?: string;
};

const rootStyles = cntl`
  collapse
  mt-[12px] 
  dark:bg-dark 
  bg-lightgrey 
  hover:bg-gray-100 
  dark:hover:bg-black-lighten 
  cursor-pointer 
  rounded-xl 
`;

export const HelpCenterCollapse = ({
  className,
  children,
  title,
  pretitle,
  posttitle,
}: HelpCenterCollapseProps) => {
  const [open, setOpen] = useState(false);

  return (
    <div className={clsx(rootStyles, className)}>
      <div
        className="flex justify-between cursor-pointer select-none p-16 transition "
        onClick={() => setOpen(!open)}
      >
        <h1 className="text-grey">
          {pretitle}
          <b className="text-primary font-bold">{title}</b>
          {posttitle}
        </h1>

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
