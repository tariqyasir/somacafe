import { ReactNode } from 'react';

import classNames from 'classnames';
import cntl from 'cntl';

export type BlockNewsContentProps = {
  className?: string;
  children?: string | ReactNode;
};

const rootStyles = cntl`
  block-news-content
  lg:h-[173px]
  rounded-[5px]
  space-y-[12px]
  p-18
`;

export const BlockNewsContent = ({
  className,
  children,
}: BlockNewsContentProps) => {
  return <div className={classNames(rootStyles, className)}>{children}</div>;
};
