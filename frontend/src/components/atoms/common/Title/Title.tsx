import React, { JSXElementConstructor, ReactElement, ReactNode } from 'react';

import classNames from 'classnames';
import cntl from 'cntl';

export type TitleProps = {
  className?: string;
  children?: string | ReactNode;
  icon?: ReactElement<any, string | JSXElementConstructor<any>>;
};

const rootStyles = cntl`
  title
  space-x-8
  flex
  items-center
`;

export const Title = ({ className, children, icon }: TitleProps) => {
  return (
    <div className={classNames(rootStyles, className)}>
      {icon &&
        React.cloneElement(icon, {
          className: 'w-18 h-18 fill-current text-primary',
        })}
      <span className="font-bold text-18">{children}</span>
    </div>
  );
};
