import { ReactNode, useState } from 'react';

import clsx from 'classnames';
import cntl from 'cntl';
import { useRouter } from 'next/router';

import IconClose from '@/assets/icons/close.svg';
import IconMobileLogoStream from '@/assets/icons/icon-mobile-streaming.svg';
import IconLiveStream from '@/assets/icons/livestreaming.svg';
import IconLogoStream from '@/assets/icons/logo-stream.svg';
import IconSideBarPanel from '@/assets/icons/sidebarpanel.svg';
import { Button } from '@/components/atoms/buttons/Button';
import { Link } from '@/components/atoms/common/Link';
import { BlockProfile } from '@/components/molecules/blocks/BlockProfile';
import { InviteGuestNavigation } from '@/components/molecules/navigation/InviteGuestNavigation';
import { InviteLinkNavigation } from '@/components/molecules/navigation/InviteLinkNavigation';
import { LiveStreamToHomeNavigation } from '@/components/molecules/navigation/LiveStreamToHomeNavigation';
import { MobileBottomNavigationQuery } from '@/components/molecules/navigation/MobileBottomNavigation';
import { StreamingSettingNavigation } from '@/components/molecules/navigation/StreamingSettingNavigation';
import { StreamingSideNavigation } from '@/components/molecules/navigation/StreamingSideNavigation';
import { useProfile } from '@/query/useProfile';
import paths from '@/utils/constants/paths.constants';
import { StreamControlsData } from '@/utils/constants/types/streamControlsData.types';

export type StreamingStudioLayoutProps = {
  className?: string;
  children?: string | ReactNode;
  image?: string | undefined;
  name?: string | undefined;
  userId?: string;
  meta?: ReactNode;
  streamControlsData: StreamControlsData;
  isSettingNavigationOpen: boolean;
  isInviteNavigationOpen: boolean;
  streamId: string;
  handleSettingNavigationClose: () => void;
  handleInviteNavigationClose: () => void;
  handleThumbnailNavigationOpen: () => void;
  handleNewLink: () => void;
};

const rootStyles = cntl`
streaming-studio-layout
items-center
w-full
h-screen
flex
flex-col
`;

export const StreamingStudioLayout = ({
  className,
  children,
  meta,
  isSettingNavigationOpen,
  isInviteNavigationOpen,
  streamControlsData,
  streamId,
  handleSettingNavigationClose,
  handleInviteNavigationClose,
  handleThumbnailNavigationOpen,
  handleNewLink,
}: StreamingStudioLayoutProps) => {
  const { data } = useProfile(true);
  const [openMenu, setOpenMenu] = useState(false);
  const [isLinkNavigationOpen, setIsLinkNavigationOpen] =
    useState<boolean>(false);
  const { query } = useRouter();

  const isHost = !query['stream-id'];

  const handleLinkNavigationOpen = () => {
    setIsLinkNavigationOpen(true);
  };

  const handleLinkNavigationClose = () => {
    setIsLinkNavigationOpen(false);
  };

  return (
    <>
      <div className={clsx(rootStyles, className)}>
        <div
          className={clsx(
            'z-10 absolute lg:relative',
            'flex flex-row items-center justify-between',
            'w-full px-18 py-4 lg:px-32 lg:py-16',
            'bg-transprent lg:bg-[#00243A] border-b-4 border-transparent lg:border-[#003D64]'
          )}
        >
          <div className="lg:hidden">
            <Button onClick={() => setOpenMenu(true)} category="link">
              <IconSideBarPanel className="fill-white h-[18px]" />
            </Button>
          </div>

          <Link to={paths.home} className="hidden lg:block">
            <IconLogoStream className=" fill-current h-[32px] w-auto" />
          </Link>

          <Link to={paths.home} className="block lg:hidden">
            <IconMobileLogoStream className=" h-[28px] w-auto" />
          </Link>

          <Link to={paths.home} className="block lg:hidden">
            <IconClose className="h-[24px] w-auto text-white" />
          </Link>

          <div className="hidden lg:flex items-center">
            {!streamControlsData.isLive && isHost && (
              <Button
                className="!rounded-lg flex !px-2"
                iconBefore={<IconLiveStream />}
                onClick={streamControlsData.onLiveStart}
              >
                Start Streaming
              </Button>
            )}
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
        <div className="flex w-full h-full overflow-hidden">
          <div className="flex w-fit">
            <div
              className={clsx(
                'hidden lg:block',
                'p-16 h-full',
                'bg-[#00243A] border-r-4 border-[#003D64]'
              )}
            >
              <LiveStreamToHomeNavigation />
            </div>
          </div>
          <div className="w-full bg-[#00243A]">{children}</div>
        </div>
      </div>

      <StreamingSideNavigation
        handleThumbnailNavigationOpen={handleThumbnailNavigationOpen}
        onOpenPostModal={() => setOpenMenu(false)}
        isOpen={openMenu}
        onClose={() => setOpenMenu(false)}
      />
      {!isHost && (
        <StreamingSettingNavigation
          isOpen={isSettingNavigationOpen}
          handleClose={handleSettingNavigationClose}
          streamControlsData={streamControlsData}
          className="block lg:hidden"
        />
      )}
      {isHost && (
        <InviteGuestNavigation
          isOpen={isInviteNavigationOpen}
          handleClose={handleInviteNavigationClose}
          handleLinkNavigationOpen={handleLinkNavigationOpen}
          className="block lg:hidden"
        />
      )}
      {isHost && (
        <InviteLinkNavigation
          isOpen={isLinkNavigationOpen}
          handleClose={handleLinkNavigationClose}
          streamId={streamId}
          handleNewLink={handleNewLink}
          className="block lg:hidden"
        />
      )}
      <MobileBottomNavigationQuery />
    </>
  );
};
