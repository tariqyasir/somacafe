import classNames from 'classnames';

import { Link, Path } from '@/components/atoms/common/Link';

export type HelpCenterNavigationProps = {
  className?: string;
  to?: Path;
  onClick?: () => void;
  categoryname?: string;
};

export const HelpCenterNavigation = ({
  className,
  categoryname,
  onClick,

  to,
}: HelpCenterNavigationProps) => {
  const CateogryLInk = to ? Link : 'button';
  return (
    <CateogryLInk to={to} onClick={onClick}>
      <div
        style={{ backgroundImage: 'url("/assets/images/helpcenter.jpg")' }}
        className={classNames(
          'relative bg-center bg-cover rounded-xl  h-[80px] w-full before:absolute before:top-0 before:left-0 before:bg-black-50 before:w-full before:h-full text-primary text-xl md:text-4xl flex items-center justify-center font-bold hover:border-1 border-primary',
          className
        )}
      >
        <span className="relative">{categoryname}</span>
      </div>
    </CateogryLInk>
  );
};
