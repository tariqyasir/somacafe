import { ReactElement, JSXElementConstructor } from 'react';

import classNames from 'classnames';
import cntl from 'cntl';

import { Link, Path } from '@/components/atoms/common/Link';

export type HelpCenterCategoryBlockProps = {
  className?: string;
  to?: Path;
  onClick?: () => void;
  categoryname?: string;
  icon?: ReactElement<any, string | JSXElementConstructor<any>>;
};

const rootStyles = cntl`
  help-center-category-block
  h-46
  p-16 
  rounded-2xl
  dark:bg-dark 
  border-white
  dark:border-grey
  hover:border-primary 
  bg-blur w-full 
  hover:bg-gray-100 
  dark:hover:bg-black-lighten 
  cursor-pointer
  shadow-lg
  dark:shadow-dark
  shadow-grey

`;

export const HelpCenterCategoryBlock = ({
  className,
  categoryname,
  onClick,
  icon,
  to,
}: HelpCenterCategoryBlockProps) => {
  const CateogryLInk = to ? Link : 'button';
  return (
    <CateogryLInk to={to} onClick={onClick}>
      <div className={classNames(rootStyles, className)}>
        <div className="flex items-center justify-center">{icon}</div>
        <div className="mt-12 text-primary  relative text-xs md:text-xl">
          {categoryname}
        </div>
      </div>
    </CateogryLInk>
  );
};
