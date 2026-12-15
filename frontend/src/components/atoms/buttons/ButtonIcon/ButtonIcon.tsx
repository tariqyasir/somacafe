import React, { JSXElementConstructor, ReactElement, ReactNode } from 'react';

import classNames from 'classnames';
import cntl from 'cntl';

import { kFormatter } from '@/utils/helpers/kFormatter';
import { stopPrevent } from '@/utils/helpers/preventClick';

export type ButtonIconProps = {
  className?: string;
  icon: ReactElement<any, string | JSXElementConstructor<any>>;
  count?: number | string;
  onClick?: (e: any) => void;
  children?: string | ReactNode;
  Tag?: any;
  iconClassName?: string;
  isBigClickableBox?: boolean;
  color?: string;
  isDisabled?: boolean;
};

const rootStyles = cntl`
  button-icon
  cursor-pointer
  flex
  items-center
`;

const circleStyles = cntl`
  w-[34px]
  h-[34px]
  hover:bg-dark/5
  dark:hover:bg-white/5
  transition-colors
  flex
  items-center
  justify-center
  rounded-full
`;

export const ButtonIcon = ({
  className,
  iconClassName,
  icon,
  count,
  onClick,
  Tag = 'div',
  children,
  isBigClickableBox,
  color,
  isDisabled,
  ...rest
}: ButtonIconProps) => {
  return (
    <Tag
      className={classNames(
        rootStyles,
        {
          'flex items-center justify-center py-[16px] w-full':
            isBigClickableBox,
          'pointer-events-none': isDisabled,
        },
        className
      )}
      onClick={(e: any) => onClick && stopPrevent(e, onClick)}
      {...rest}
    >
      <div className={circleStyles} style={{ color }}>
        {React.cloneElement(icon, {
          className: classNames(
            iconClassName,
            'fill-current transition duration-300 w-[20px] h-[20px]',
            isDisabled ? 'text-primary/50' : 'text-primary'
          ),
          style: {
            color,
          },
        })}
      </div>

      {count !== undefined && (
        <div
          className="ml-8 text-[14px] transition duration-300"
          style={{ color }}
        >
          {kFormatter(count)}
        </div>
      )}

      {children}
    </Tag>
  );
};
