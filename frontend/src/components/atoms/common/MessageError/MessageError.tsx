import { ReactNode } from 'react';

import classNames from 'classnames';

export type MessageErrorProps = {
  className?: string;
  children?: string | ReactNode;
};

export const MessageError = ({ className, children }: MessageErrorProps) => {
  return (
    <div className={classNames('mt-8 text-xs text-red font-bold', className)}>
      {children}
    </div>
  );
};
