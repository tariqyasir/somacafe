import { ReactNode } from 'react';

import clsx from 'classnames';
import cntl from 'cntl';

export type CMSParagraphProps = {
  className?: string;
  children?: string | ReactNode;
};

const rootStyles = cntl`
  flex
  flex-col
  text-justify
  space-y-16
  px-10
  sm:px-0
  text-[14px]
  dark:text-[#F2F3F4]
`;

export const CMSParagraph = ({ className, children }: CMSParagraphProps) => {
  return <div className={clsx(rootStyles, className)}>{children}</div>;
};
