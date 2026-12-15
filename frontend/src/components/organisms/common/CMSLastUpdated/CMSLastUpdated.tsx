import { ReactNode } from 'react';

import clsx from 'classnames';
import cntl from 'cntl';

export type CMSLastUpdatedProps = {
  className?: string;
  children?: string | ReactNode;
};

const rootStyles = cntl`
  c-m-s-last-updated
  w-full
  z-10
  bg-slate-700
  rounded-xl
  text-center
  align-bottom 
  py-12
  my-[16px]
  text-primary
  font-bold
  shadow-gray-100
`;

export const CMSLastUpdated = ({ className }: CMSLastUpdatedProps) => {
  return (
    <div className={clsx(rootStyles, className)}>
      Last Updated: 5 January 2024
    </div>
  );
};
