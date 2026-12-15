import { ReactNode, useState } from 'react';

import clsx from 'classnames';
import cntl from 'cntl';

import IconArrow from '@/assets/icons/arrow-down.svg';

export type CollapseSideProps = {
  className?: string;
  children?: string | ReactNode;
  title: string;
};

const rootStyles = cntl`
collapse-side
items-center
lg:flex
lg:flex-row
space-x-[24px]

`;

export const CollapseSide = ({
  className,
  children,
  title,
}: CollapseSideProps) => {
  const [open, setOpen] = useState(false);

  return (
    <div className={clsx(rootStyles, className)}>
      <div
        className="flex justify-between cursor-pointer select-none  hover:text-primary transition font-bold lg:w-[250px] lg:relative p-24"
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

      {open && (
        <div className="pb-16 pl-16 pr-16 z-20 lg:absolute lg:top-[50px] lg:left-[500px]">
          {children}
        </div>
      )}
    </div>
  );
};
