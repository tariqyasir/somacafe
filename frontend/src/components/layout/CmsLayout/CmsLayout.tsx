import { ReactNode } from 'react';

import clsx from 'classnames';
import cntl from 'cntl';

import IconLogo from '@/assets/icons/logo-full.svg';
import { BackToTop } from '@/components/atoms/buttons/BackToTop';
import { Link } from '@/components/atoms/common/Link';
import { AuthNavigation } from '@/components/molecules/navigation/AuthNavigation';
import paths from '@/utils/constants/paths.constants';

export type CmsLayoutProps = {
  className?: string;
  children?: string | ReactNode;
};

const rootStyles = cntl`
  cms-layout
  py-24
`;

export const CmsLayout = ({ className, children }: CmsLayoutProps) => {
  return (
    <>
      <div className={clsx(rootStyles, className)}>
        <div className="max-w-[1200px] m-auto h-auto w-auto p-16 flex flex-col space-y-16 bg-blur rounded-xl">
          <Link to={paths.home}>
            <IconLogo className="fill-current h-[95px] max-w-full w-auto m-auto mb-8" />
          </Link>

          <div className="lg:w-2/3 m-auto space-y-16">
            <AuthNavigation />
          </div>
          <div>{children}</div>
        </div>
        <BackToTop className="fixed right-8 bottom-8" />
      </div>
    </>
  );
};
