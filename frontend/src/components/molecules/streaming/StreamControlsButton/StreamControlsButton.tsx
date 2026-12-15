import React, { ReactElement } from 'react';

import classnames from 'classnames';

import { Button } from '@/components/atoms/buttons/Button';

type StreamControlsButtonProps = {
  children?: ReactElement;
  className?: string;
  to?: string;
  isDisabled?: boolean;
  onClick?: () => void;
};

export const StreamControlsButton = ({
  children,
  className,
  to,
  isDisabled,
  onClick,
}: StreamControlsButtonProps) => {
  return (
    <Button
      isDisabled={isDisabled}
      className={classnames(
        'max-w-max sm:h-[36px] sm:px-8 md:h-[45px] bg-transparent sm:border-none',
        'border border-white !rounded-lg',
        className ?? ''
      )}
      to={to}
      onClick={onClick}
      size="xs"
    >
      {children &&
        React.cloneElement(children, {
          className: classnames(
            'w-[16px] h-[16px]',
            'sm:w-[20px] sm:h-[20px]',
            'md:w-[24px] md:h-[24px]',
            'fill-white'
          ),
        })}
    </Button>
  );
};
