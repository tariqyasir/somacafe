import React, { ReactNode } from 'react';

import clsx from 'classnames';
import cntl from 'cntl';

import { Link, Path } from '@/components/atoms/common/Link';

export type ButtonNavigationProps = {
  className?: string;
  children?: any;
  to?: Path;
  isActive?: boolean;
  isSecondary?: boolean;
  onClick?: () => void;

  rightSlot?: ReactNode;
};

const rootStyles = cntl`
  button-navigation
  justify-start
  text-14
  w-full
`;

export const ShowMoreButton = ({
  className,
  children,
  onClick,
  to,

  isActive,
  isSecondary,
  rightSlot,
}: ButtonNavigationProps) => {
  const Root = to ? Link : 'button';

  return (
    <Root
      to={to}
      onClick={onClick}
      className={clsx(
        rootStyles,
        { 'text-primary': isActive, 'font-bold': isSecondary },
        className
      )}
    >
      <div className=" underline decoration-1 rounded-b-lg flex flex-row h-[45px] px-16 items-center text-white  hover:text-white hover:dark:text-white dark:bg-[#1E4258] bg-primary hover:bg-[#1E4258] dark:hover:bg-primary cursor-pointer space-x-8 transition-colors">
        <span>{children}Show More</span>
      </div>
      {rightSlot}
    </Root>
  );
};

export default ShowMoreButton;
