import clsx from 'classnames';
import cntl from 'cntl';
import { useRouter } from 'next/router';

import IconAddThumbnail from '@/assets/icons/add-thumbnail.svg';
import IconGeolocationMarker from '@/assets/icons/geolocation-marker.svg';
import IconHome from '@/assets/icons/home.svg';
import IconStreamingHome from '@/assets/icons/livestreaming.svg';
import IconNavigationMultistream from '@/assets/icons/multistream-home.svg';
import { ButtonNavigation } from '@/components/atoms/buttons/ButtonNavigation';
import paths from '@/utils/constants/paths.constants';

export type StreaminigModuleNavigationProps = {
  className?: string;
  isMobile?: boolean;
  handleClose: () => void;
  onOpenPostModal?: () => void;
  handleThumbnailNavigationOpen: () => void;
};

const rootStyles = cntl`
streaminig-module-navigation
  relative
  divide-y
  divide-white-20
  border-b
  border-white-20
`;

export const StreaminigModuleNavigation = ({
  className,
  handleClose,
  handleThumbnailNavigationOpen,
}: StreaminigModuleNavigationProps) => {
  const { query, asPath } = useRouter();

  const isHost = !query['stream-id'];
  const handleOpenAddThumbnail = () => {
    handleClose();
    handleThumbnailNavigationOpen();
  };

  return (
    <div className={clsx(rootStyles, className)}>
      <ButtonNavigation
        className="!text-white px-12 py-32"
        isSecondary
        isActive={asPath === paths.streamhome}
        icon={<IconStreamingHome />}
        to={paths.streamhome}
      >
        Back to Streaming Studio
      </ButtonNavigation>
      {/*
      <ButtonNavigation
        className="py-[16px] lg:py-24"
        isSecondary
        isActive={asPath === paths.streamrecord}
        icon={<IconRecord />}
        to={paths.streamrecord}
      >
        Record Only
      </ButtonNavigation>
      <ButtonNavigation
        className="py-[16px] lg:py-24"
        isSecondary
        isActive={asPath === paths.streameventscheduling}
        icon={<IconScheduleEvent />}
        to={paths.streameventscheduling}
      >
        Schedule Event
      </ButtonNavigation>
      <ButtonNavigation
        className="py-[16px] lg:py-24"
        isSecondary
        isActive={asPath === paths.streamstorage}
        icon={<IconVideoStorage />}
        to={paths.streamstorage}
      >
        Video Storage
      </ButtonNavigation>
      <ButtonNavigation
        className="py-[16px] lg:py-24"
        isSecondary
        isActive={asPath === paths.streamsettings}
        icon={<IconSettings />}
        to={paths.streamsettings}
      >
        Live Stream Settings
      </ButtonNavigation>
      <ButtonNavigation
        className="py-[16px] lg:py-24"
        isSecondary
        isActive={asPath === paths.streamdashboard}
        icon={<IconDashboard />}
        to={paths.streamdashboard}
      >
        Analytics
      </ButtonNavigation>
      */}
      {isHost && asPath === paths.streamstart && (
        <ButtonNavigation
          className="!text-white px-12 py-32"
          isSecondary
          isActive={asPath === paths.home}
          icon={<IconAddThumbnail />}
          onClick={handleOpenAddThumbnail}
        >
          Add Thumbnail
        </ButtonNavigation>
      )}
      <ButtonNavigation
        className="!text-white px-12 py-32"
        isSecondary
        isActive={asPath === paths.home}
        icon={<IconHome />}
        to={paths.home}
      >
        Back to My Timeline
      </ButtonNavigation>
      {isHost && (
        <>
          <ButtonNavigation
            className="!text-white px-12 py-32"
            isSecondary
            isActive={asPath === paths.streambilling}
            icon={<IconGeolocationMarker />}
            to={paths.streambilling}
          >
            Add My Geolocation
          </ButtonNavigation>
          <ButtonNavigation
            className="!text-white px-12 py-32"
            isSecondary
            isActive={asPath === paths.notifications}
            icon={<IconNavigationMultistream />}
            to={paths.notifications}
          >
            Multistream
          </ButtonNavigation>
        </>
      )}
    </div>
  );
};

export default StreaminigModuleNavigation;
