import { ReactNode, useState } from 'react';

import clsx from 'classnames';
import cntl from 'cntl';

import IconGoLive from '@/assets/icons/livestreaming.svg';
import IconLogoStream from '@/assets/icons/newlogo.svg';
import IconSideBarPanel from '@/assets/icons/sidebarpanel.svg';
import { Button } from '@/components/atoms/buttons/Button';
import { ThemeToggler } from '@/components/atoms/buttons/ThemeToggler';
import { Link } from '@/components/atoms/common/Link';
import { BlockProfile } from '@/components/molecules/blocks/BlockProfile';
import { LiveStreamToHomeNavigation } from '@/components/molecules/navigation/LiveStreamToHomeNavigation';
import { MobileBottomNavigationQuery } from '@/components/molecules/navigation/MobileBottomNavigation';
import { StreamingNavigation } from '@/components/molecules/navigation/StreamingNavigation';
import { StreamingSideNavigation } from '@/components/molecules/navigation/StreamingSideNavigation';
import { useProfile } from '@/query/useProfile';
import paths from '@/utils/constants/paths.constants';

export type StreamingLayoutProps = {
  className?: string;
  children?: string | ReactNode;
  image?: string | undefined;
  name?: string | undefined;
  userId?: string;
  meta?: ReactNode;
};

const rootStyles = cntl`
  streaming-layout
  items-center
  w-full
  h-screen

`;

export const StreamingLayout = ({
  className,
  children,
  meta,
}: StreamingLayoutProps) => {
  const { data } = useProfile(true);
  const [openMenu, setOpenMenu] = useState(false);
  return (
    <>
      <div className={clsx(rootStyles, className)}>
        <div
          className={clsx(
            'z-2 relative',
            'flex justify-between items-center',
            'w-full lg:px-[12px] p-8 border-b-4 border-[#003D64]'
          )}
        >
          <div className="lg:hidden ">
            <Button onClick={() => setOpenMenu(true)} category="link">
              <IconSideBarPanel className="fill-current h-[18px]" />
            </Button>
          </div>

          <Link to={paths.home} className="">
            <IconLogoStream className="fill-current h-[32px] w-auto" />
          </Link>
          <div className="items-center lg:hidden">
            <ThemeToggler />
          </div>
          <div className="hidden lg:flex items-center">
            <Button
              to={paths.streamstart}
              category="startstreamingnow"
              iconBefore={<IconGoLive />}
            >
              START STREAMING!!!
            </Button>
            <div className="items-center p-12">
              <ThemeToggler />
            </div>
            <Link to={paths.profile}>
              <BlockProfile
                id={data?.id}
                image={data?.ava_src}
                name={data?.username}
                isAdmin={data?.isAdmin}
              />
            </Link>
          </div>
        </div>

        {meta}

        <div className="flex w-full ">
          <div className={clsx('hidden lg:block')}>
            <LiveStreamToHomeNavigation />
          </div>
          <div className="w-full">{children}</div>
        </div>
      </div>

      <StreamingSideNavigation
        onOpenPostModal={() => {
          setOpenMenu(false);
        }}
        isOpen={openMenu}
        onClose={() => setOpenMenu(false)}
      />
      <MobileBottomNavigationQuery />
    </>
  );
};

export const StreamingLayoutInnerWithNavigation = ({
  children,
  active,
}: any) => {
  return (
    <div className="w-full p-[8px]">
      <div className="p-[6px] rounded-lg">
        <StreamingNavigation active={active} />
      </div>
      <div className="w-full p-[8px]">{children}</div>
    </div>
  );
};
