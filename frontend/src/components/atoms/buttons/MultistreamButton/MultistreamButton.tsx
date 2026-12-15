import React, { JSXElementConstructor, ReactElement } from 'react';

import classNames from 'classnames';

export interface IMultistreamButtonrops {
  className?: string;
  icon: ReactElement<any, string | JSXElementConstructor<any>>;
  isDisabled?: boolean;
  handleClick: () => void;
}

export const MultistreamButton: React.FC<IMultistreamButtonrops> = ({
  className,
  icon,
  isDisabled,
  handleClick,
}) => {
  return (
    <button
      className={classNames(
        'flex justify-center items-center',
        'border-2 hover:border-[#0098F8]',
        'rounded-xl px-5 py-2 xl:py-5 max-h-[80px]',
        isDisabled && 'opacity-50 pointer-events-none',
        className
      )}
      disabled={isDisabled || false}
      onClick={handleClick}
    >
      {React.cloneElement(icon, {
        className: classNames('fill-current h-full'),
      })}
    </button>
  );
};
