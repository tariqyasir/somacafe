import React, { JSXElementConstructor, ReactElement, ReactNode } from 'react';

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
  icon?: ReactElement<any, string | JSXElementConstructor<any>>;
  rightSlot?: ReactNode;
  isWhite?: boolean;
  tooltip?: string;
};

const rootStyles = cntl`
  button-navigation
  flex
  items-center
  justify-between
  text-sm
  xl:text-base
  group
`;

export const ButtonNavigation = ({
  className,
  children,
  onClick,
  to,
  icon,
  isActive,
  isSecondary,
  rightSlot,
  isWhite,
  tooltip,
}: ButtonNavigationProps) => {
  const Root = to ? Link : 'button';

  return (
    <div className="group relative">
      <Root
        to={to}
        onClick={onClick}
        className={clsx(
          rootStyles,
          { 'text-primary': isActive, 'font-bold': isSecondary },
          className
        )}
      >
        <div
          className={clsx('flex items-center space-x-[8px] transition-colors', {
            'group-hover:text-primary': !isWhite,
            'text-white group-hover:bg-white/10': isWhite,
            'p-[8px] rounded-full': !!icon && !children,
          })}
        >
          {icon &&
            React.cloneElement(icon, {
              className: clsx(
                'w-16 h-16 fill-current text-current transition-colors'
              ),
            })}
          {children && <span className="transition-colors">{children}</span>}
        </div>
        {rightSlot}
      </Root>
      {tooltip && (
        <div className="tooltip-right absolute transform translate-x-[160px] -translate-y-[60px] right-0 scale-0 transition-all rounded bg-gray-800 p-2 text-xs text-white group-hover:scale-100 w-[150px] z-30">
          {tooltip}
        </div>
      )}
    </div>
  );
};

export default ButtonNavigation;
