import { ReactNode } from 'react';

import classNames from 'classnames';
import cntl from 'cntl';

export type CMSPagesContentBlockProps = {
  className?: string;
  children?: string | ReactNode;
};

const rootStyles = cntl`
  c-m-s-pages-content-block
  w-full
  bg-[#1E4258]
  rounded-[5px]
  p-18
  my-[16px]
  text-white
`;

export const CMSPagesContentBlock = ({
  className,
  children,
}: CMSPagesContentBlockProps) => {
  return <div className={classNames(rootStyles, className)}>{children}</div>;
};
