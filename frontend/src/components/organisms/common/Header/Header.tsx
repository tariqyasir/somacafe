import { ReactNode, useState } from 'react';

import clsx from 'classnames';
import cntl from 'cntl';
import { useRouter } from 'next/router';

import IconLogo from '@/assets/icons/logo-full.svg';
import { ButtonBack } from '@/components/atoms/buttons/ButtonBack';
import { ButtonMenu } from '@/components/atoms/buttons/ButtonMenu';
import { Link } from '@/components/atoms/common/Link';
import { BlockProfile } from '@/components/molecules/blocks/BlockProfile';
import { SideMenu } from '@/components/molecules/common/SideMenu';
import paths from '@/utils/constants/paths.constants';

import { FormSearch } from '../../forms/FormSearch';

export type HeaderProps = {
  className?: string;
  children?: string | ReactNode;
  image?: string | undefined;
  name: string | undefined;
  userId: string;
  hideDesktop?: boolean;
  title?: string;
  isAdmin: number;
  onOpenPostModal: () => void;
};

const rootStyles = cntl`
  header
  lg:h-[70px]
  h-[45px]
  w-full
  fixed
  top-0
  left-0
  z-40
  bg-white
  dark:bg-dark
  border-b
  dark:border-b-dark-lighten
`;

export const Header = ({
  className,
  image,
  name,
  userId,
  hideDesktop,
  title,
  isAdmin,
  onOpenPostModal,
}: HeaderProps) => {
  const { pathname } = useRouter();
  const [openMenu, setOpenMenu] = useState(false);

  return (
    <header
      className={clsx(rootStyles, { 'lg:hidden': hideDesktop }, className)}
    >
      <div className="container h-full flex items-center relative">
        <div className="lg:hidden">
          {pathname === '/' ? (
            <ButtonMenu image={image} onClick={() => setOpenMenu(true)} />
          ) : (
            <ButtonBack />
          )}
        </div>

        <Link
          to={paths.home}
          className="h-full items-center w-1/4 hidden lg:flex"
        >
          <IconLogo className="fill-current h-[30px] w-auto" />
        </Link>

        <main
          className={clsx('lg:w-1/2 ml-16 lg:ml-40 flex-1 lg:flex-auto', {
            'hidden lg:block': !pathname.includes('search/'),
          })}
        >
          <FormSearch />
        </main>

        <div
          className={clsx('lg:hidden ml-[8px] font-bold', {
            hidden: pathname.includes('search/'),
          })}
        >
          {title}
        </div>

        <div className="w-1/4 hidden lg:flex lg:justify-end ml-16 lg:ml-40 text-primary">
          <Link to={paths.profile}>
            <BlockProfile
              id={userId}
              image={image}
              name={name}
              isAdmin={isAdmin}
            />
          </Link>
        </div>

        <SideMenu
          onOpenPostModal={() => {
            setOpenMenu(false);
            onOpenPostModal();
          }}
          isOpen={openMenu}
          onClose={() => setOpenMenu(false)}
        />
      </div>
    </header>
  );
};
