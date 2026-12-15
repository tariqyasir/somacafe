import { ReactNode } from 'react';

import classNames from 'classnames';
import cntl from 'cntl';

import IconArrow from '@/assets/icons/arrow-down.svg';

import { Link } from '../../common/Link';

export type ButtonViewRepliesProps = {
  className?: string;
  children?: string | ReactNode;
  to: string;
  count: number | string;
};

const rootStyles = cntl`
  button-view-replies
  flex
  items-center
  justify-between
  py-[8px]
  px-[16px]
  bg-dark/10
  dark:bg-white/10
  hover:text-dark
  dark:hover:text-white
  transition-colors
`;

export const ButtonViewReplies = ({
  className,
  children,
  to,
  count,
}: ButtonViewRepliesProps) => {
  return (
    <Link isLinkStyle to={to} className={classNames(rootStyles, className)}>
      <div>{children}</div>

      <div className="flex items-center space-x-[8px]">
        <span>
          {count} {count === 1 ? 'reply' : 'replies'}
        </span>
        <IconArrow className="w-[10px] h-[10px] fill-current -rotate-90" />
      </div>
    </Link>
  );
};
