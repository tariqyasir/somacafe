import React, { JSXElementConstructor, ReactElement } from 'react';

import classNames from 'classnames';

export interface IStreamLayoutButtonProps {
  className?: string;
  layoutIcon: ReactElement<any, string | JSXElementConstructor<any>>;
  isActive?: boolean;
  handleClick: (value: number) => void;
  layoutId: number;
}

export const StreamLayoutButton: React.FC<IStreamLayoutButtonProps> = ({
  className,
  layoutIcon,
  isActive,
  handleClick,
  layoutId,
}) => {
  return (
    <button
      className={classNames(
        'border-2  hover:border-[#0098F8]',
        'rounded-xl p-2 w-fit max-h-[80px]',
        isActive ? 'border-[#0098F8]' : 'border-[#FFFFFF]/50',
        isActive ? 'bg-[#0098F8]' : 'bg-transparent',
        className
      )}
      onClick={() => handleClick(layoutId)}
    >
      {React.cloneElement(layoutIcon, {
        className: classNames(
          'fill-current transition duration-300 w-full h-full',
          isActive ? 'text-[#0084E4]' : 'text-[#FFFFFF]/60'
        ),
      })}
    </button>
  );
};
