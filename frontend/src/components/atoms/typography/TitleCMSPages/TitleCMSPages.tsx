import React, { JSXElementConstructor, ReactElement, ReactNode } from 'react';

import classNames from 'classnames';
import cntl from 'cntl';

export type TitleCMSPagesProps = {
  className?: string;
  children?: string | ReactNode;
  icon?: ReactElement<any, string | JSXElementConstructor<any>>;
};

const rootStyles = cntl`
  title-c-m-s-pages
  space-x-8
  flex
  items-center
  p-8
`;

export const TitleCMSPages = ({
  className,
  children,
  icon,
}: TitleCMSPagesProps) => {
  return (
    <div className={classNames(rootStyles, className)}>
      {icon &&
        React.cloneElement(icon, {
          className: 'w-18 h-18 fill-current text-primary',
        })}
      <span className="font-bold text-2xl">{children}</span>
    </div>
  );
};
