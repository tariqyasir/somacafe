import clsx from 'classnames';
import cntl from 'cntl';

import IconGeolocation from '@/assets/icons/geolocation.svg';
import IconHome from '@/assets/icons/home.svg';
import IconLiveStreming from '@/assets/icons/livestreaming.svg';
import IconLogOut from '@/assets/icons/logout.svg';
import IconNotification from '@/assets/icons/notification-bell.svg';
import { ButtonNavigation } from '@/components/atoms/buttons/ButtonNavigation';
import paths from '@/utils/constants/paths.constants';

export type LiveStreamToHomeNavigationProps = {
  className?: string;
};

const rootStyles = cntl`
live-stream-to-home-navigation
h-full
flex
flex-col
justify-between
p-12
`;

export const LiveStreamToHomeNavigation = ({
  className,
}: LiveStreamToHomeNavigationProps) => {
  return (
    <div className={clsx(rootStyles, className)}>
      <div>
        <ButtonNavigation
          className="py-[16px] lg:py-24"
          icon={<IconHome />}
          to={paths.home}
          tooltip={'Click to go back to Soma Cafe Timeline'}
        ></ButtonNavigation>
        <hr className="bg-white w-full" />
        <ButtonNavigation
          className="py-[16px] lg:py-24"
          isWhite
          icon={<IconGeolocation />}
          tooltip={'Click to go back to Soma Cafe Timeline'}
          to={paths.home}
        ></ButtonNavigation>
        <hr className="bg-white w-full" />
        <ButtonNavigation
          className="py-[16px] lg:py-24"
          icon={<IconLiveStreming />}
          tooltip={'Click to start Live Stream'}
          to={paths.streamstart}
        ></ButtonNavigation>
        <hr className="bg-white w-full" />
        <ButtonNavigation
          className="py-[16px] lg:py-24"
          icon={<IconNotification />}
          tooltip={'Click to see your notifications'}
          to={paths.notifications}
        ></ButtonNavigation>
      </div>
      <div>
        <ButtonNavigation
          className="py-[16px] lg:py-24"
          icon={<IconLogOut />}
          tooltip={'Click to go back to Soma Cafe Timeline'}
          to={paths.home}
        ></ButtonNavigation>
      </div>
    </div>
  );
};
export default LiveStreamToHomeNavigation;
