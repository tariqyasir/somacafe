import clsx from 'classnames';
import cntl from 'cntl';
import { useRouter } from 'next/router';

import IconCardPlane from '@/assets/icons/card-plane.svg';
import IconTrendsForYou from '@/assets/icons/hashtag.svg';
import IconHome from '@/assets/icons/home.svg';
import IconMessages from '@/assets/icons/message.svg';
import IconMore from '@/assets/icons/more.svg';
import IconNewUser from '@/assets/icons/newuser.svg';
import IconNotification from '@/assets/icons/notification-bell.svg';
import IconProfile from '@/assets/icons/profile.svg';
import IconSettings from '@/assets/icons/settings.svg';
import IconWhoToFollow from '@/assets/icons/whotofollow.svg';
import { Button } from '@/components/atoms/buttons/Button';
import { ButtonNavigation } from '@/components/atoms/buttons/ButtonNavigation';
import { useStatus } from '@/query/useStatus';
import paths from '@/utils/constants/paths.constants';

import { ButtonNavigationCollapse } from '../../collapses/ButtonNavigationCollapse';
import { AuthNavigation } from '../AuthNavigation';
import { NavigationSettings } from '../NavigationSettings';

export type SideNavigationProps = {
  className?: string;
  isMobile?: boolean;
  messagesCount?: number;
  notificationsCount?: number;
  onOpenPostModal?: () => void;
};

const rootStyles = cntl`
  side-navigation
  relative
  divide-y
  divide-dark/5
  dark:divide-white/5
  border-b
  border-dark/5
  dark:border-white/5
`;

export const SideNavigation = ({
  className,
  isMobile,
  messagesCount,
  notificationsCount,
  onOpenPostModal,
}: SideNavigationProps) => {
  const { asPath } = useRouter();

  return (
    <div className={clsx(rootStyles, className)}>
      <Button
        onClick={onOpenPostModal}
        className="mb-24"
        iconBefore={<IconCardPlane />}
      >
        Add New Post
      </Button>

      {isMobile ? (
        <>
          <ButtonNavigation
            className="py-[16px] lg:py-24"
            isSecondary
            isActive={asPath === paths.home}
            icon={<IconHome />}
            to={paths.home}
          >
            Home
          </ButtonNavigation>
          {/* <ButtonNavigation
            className="py-[16px] lg:py-24"
            isSecondary
            isActive={asPath === paths.streamhome}
            icon={<IconLiveStreaming />}
            to={paths.streamhome}
          >
            Live Stream
          </ButtonNavigation> */}
          <ButtonNavigation
            className="py-[16px] lg:py-24"
            isSecondary
            isActive={asPath === paths.notifications}
            icon={<IconNotification />}
            to={paths.notifications}
          >
            {`Notifications`}
            {notificationsCount ? (
              <span className="animate-pulse text-primary">
                {' '}
                ({notificationsCount})
              </span>
            ) : (
              ''
            )}
          </ButtonNavigation>
          <ButtonNavigation
            className="py-[16px] lg:py-24"
            isSecondary
            isActive={asPath === paths.messages}
            icon={<IconMessages />}
            to={paths.messages}
          >
            {`Messages`}
            {messagesCount ? (
              <span className="animate-pulse text-primary">
                {' '}
                ({messagesCount})
              </span>
            ) : (
              ''
            )}
          </ButtonNavigation>
          <ButtonNavigation
            className="py-[16px] lg:py-24"
            isSecondary
            isActive={asPath === paths.profile}
            icon={<IconProfile />}
            to={paths.profile}
          >
            Profile
          </ButtonNavigation>
          <ButtonNavigation
            className="py-[16px] lg:py-24"
            isSecondary
            isActive={asPath === paths.trends}
            icon={<IconTrendsForYou />}
            to={paths.trends}
          >
            Trends for you
          </ButtonNavigation>
          <ButtonNavigation
            className="py-[16px] lg:py-24"
            isSecondary
            isActive={asPath === paths.connect}
            icon={<IconWhoToFollow />}
            to={paths.connect}
          >
            Who to follow
          </ButtonNavigation>
          <ButtonNavigation
            className="py-[16px] lg:py-24"
            isSecondary
            isActive={asPath === paths.invite}
            icon={<IconNewUser />}
            to={paths.invite}
          >
            Invite friends
          </ButtonNavigation>
          <ButtonNavigationCollapse
            className="py-[16px] lg:py-24"
            label="Settings"
            isSecondary
            icon={<IconSettings />}
          >
            <NavigationSettings className="py-16" />
          </ButtonNavigationCollapse>
        </>
      ) : (
        <>
          <ButtonNavigation
            className="py-[16px] lg:py-24"
            isSecondary
            isActive={asPath === paths.home}
            icon={<IconHome />}
            to={paths.home}
          >
            Home
          </ButtonNavigation>
          {/* <ButtonNavigation
            className="py-[16px] lg:py-24"
            isSecondary
            isActive={asPath === paths.streamhome}
            icon={<IconLiveStreaming />}
            to={paths.streamhome}
          >
            Live Stream
          </ButtonNavigation> */}
          <ButtonNavigation
            className="py-[16px] lg:py-24"
            isSecondary
            isActive={asPath === paths.notifications}
            icon={<IconNotification />}
            to={paths.notifications}
          >
            {`Notifications`}
            {notificationsCount ? (
              <span className="animate-pulse text-primary">
                {' '}
                ({notificationsCount})
              </span>
            ) : (
              ''
            )}
          </ButtonNavigation>
          <ButtonNavigation
            className="py-[16px] lg:py-24"
            isSecondary
            isActive={asPath === paths.messages}
            icon={<IconMessages />}
            to={paths.messages}
          >
            {`Messages`}
            {messagesCount ? (
              <span className="animate-pulse text-primary">
                {' '}
                ({messagesCount})
              </span>
            ) : (
              ''
            )}
          </ButtonNavigation>
          <ButtonNavigation
            className="py-[16px] lg:py-24"
            isSecondary
            isActive={asPath === paths.profile}
            icon={<IconProfile />}
            to={paths.profile}
          >
            Profile
          </ButtonNavigation>
          <ButtonNavigation
            className="py-[16px] lg:py-24"
            isSecondary
            isActive={asPath === paths.settingsNotifications}
            icon={<IconSettings />}
            to={paths.settingsNotifications}
          >
            Settings
          </ButtonNavigation>
        </>
      )}

      <ButtonNavigationCollapse
        className="py-[16px] lg:py-24"
        label="More"
        isSecondary
        icon={<IconMore />}
      >
        <AuthNavigation isVertical className="py-16" />
      </ButtonNavigationCollapse>
    </div>
  );
};

export const SideNavigationQuery = (props: SideNavigationProps) => {
  const { data } = useStatus();

  return (
    <SideNavigation
      messagesCount={data?.messages}
      notificationsCount={data?.notifications}
      {...props}
    />
  );
};

export default SideNavigation;
