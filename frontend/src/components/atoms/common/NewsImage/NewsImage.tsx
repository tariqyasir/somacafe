import { ReactNode } from 'react';

import classNames from 'classnames';
import cntl from 'cntl';

export type NewsImageProps = {
  className?: string;
  children?: string | ReactNode;
};

const rootStyles = cntl`
  news-image
  h-[173px]
  w-[400px]
  relative bg-center bg-cover
`;

export const NewsImage = ({ className, children }: NewsImageProps) => {
  return <div className={classNames(rootStyles, className)}>{children}</div>;
};
