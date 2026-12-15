import clsx from 'classnames';
import cntl from 'cntl';
import { useRouter } from 'next/router';

import IconBlockUser from '@/assets/icons/block-user.svg';
import IconBug from '@/assets/icons/bug.svg';
import IconLiveStreaming from '@/assets/icons/livestreaming.svg';
import IconMyStyle from '@/assets/icons/mystyle.svg';
import IconNotification from '@/assets/icons/notification.svg';
import IconProfile from '@/assets/icons/profile.svg';
import IconMute from '@/assets/icons/volume-mute.svg';
import { ButtonNavigation } from '@/components/atoms/buttons/ButtonNavigation';
import paths from '@/utils/constants/paths.constants';

export type Props = {
  className?: string;
};

const rootStyles = cntl`
  auth-navigation
  flex
  justify-between
`;

export const NavigationSettings = ({ className }: Props) => {
  const { pathname } = useRouter();

  return (
    <div
      className={clsx(rootStyles, 'flex-col items-start space-y-16', className)}
    >
      <ButtonNavigation
        isActive={pathname.includes(paths.youraccount)}
        to={paths.youraccount}
        icon={<IconProfile />}
      >
        Your account
      </ButtonNavigation>
      {/* <ButtonNavigation icon={<IconHelpCenter />}>Help Center</ButtonNavigation> */}
      <ButtonNavigation
        isActive={pathname.includes(paths.settingsmutedusers)}
        to={paths.settingsmutedusers}
        icon={<IconMute />}
      >
        Muted Users
      </ButtonNavigation>
      <ButtonNavigation
        isActive={pathname.includes(paths.settingsblockedusers)}
        to={paths.settingsblockedusers}
        icon={<IconBlockUser />}
      >
        Blocked Users
      </ButtonNavigation>
      <ButtonNavigation
        isActive={pathname.includes(paths.settingsNotifications)}
        to={paths.settingsNotifications}
        icon={<IconNotification />}
      >
        Notifications
      </ButtonNavigation>
      <ButtonNavigation
        isActive={pathname.includes(paths.settingsStreaming)}
        to={paths.settingsStreaming}
        icon={<IconLiveStreaming />}
      >
        Streaming
      </ButtonNavigation>
      <ButtonNavigation
        isActive={pathname.includes(paths.settingsBugReport)}
        to={paths.settingsBugReport}
        icon={<IconBug />}
      >
        Report a Bug
      </ButtonNavigation>

      <ButtonNavigation
        isActive={pathname.includes(paths.mystyle)}
        to={paths.mystyle}
        icon={<IconMyStyle />}
      >
        Soma Style
      </ButtonNavigation>
    </div>
  );
};

export default NavigationSettings;
