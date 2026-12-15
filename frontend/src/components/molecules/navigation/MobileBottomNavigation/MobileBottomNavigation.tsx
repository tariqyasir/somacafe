import classNames from 'classnames';
import cntl from 'cntl';

import IconHome from '@/assets/icons/home.svg';
import IconLiveStreaming from '@/assets/icons/livestreaming.svg';
import IconMessages from '@/assets/icons/message.svg';
import IconNotification from '@/assets/icons/notification.svg';
import IconSearch from '@/assets/icons/search.svg';
import { Button } from '@/components/atoms/buttons/Button';
import { useStatus } from '@/query/useStatus';
import config from '@/utils/constants/config.constants';
import paths from '@/utils/constants/paths.constants';

export type MobileBottomNavigationProps = {
  className?: string;
  active?: 'home' | 'notifications' | 'livestream' | 'messages' | 'search';
  messagesCount?: number;
  notificationsCount?: number;
};

const rootStyles = cntl`
  mobile-bottom-navigation
  fixed 
  bottom-0
  right-0 
  w-full
  dark:bg-dark 
  bg-white
  border-t
  dark:border-t-dark-lighten
  flex
  justify-around
  visible
  lg:invisible
  z-10
`;

export const MobileBottomNavigation = ({
  className,
  active,
  messagesCount,
  notificationsCount,
}: MobileBottomNavigationProps) => {
  return (
    <div
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      className={classNames(rootStyles, className)}
    >
      <Button
        category={active === 'home' ? 'posticon' : 'posticon'}
        isDisabled={active === 'home'}
        iconBefore={<IconHome />}
        to={paths.home}
        className="mb-auto"
      ></Button>

      <Button
        category={active === 'notifications' ? 'posticon' : 'posticon'}
        isDisabled={active === 'notifications'}
        to={paths.notifications}
        iconBefore={<IconNotification />}
        className={classNames('mb-auto', {
          'animate-bounce': notificationsCount && notificationsCount !== 0,
        })}
      ></Button>

      {config.streamingEnabled && (
        <Button
          category={active === 'livestream' ? 'posticon' : 'posticon'}
          isDisabled={active === 'livestream'}
          to={paths.streamstart}
          iconBefore={<IconLiveStreaming />}
          className={classNames('mb-auto')}
        ></Button>
      )}

      <Button
        category={active === 'messages' ? 'posticon' : 'posticon'}
        isDisabled={active === 'messages'}
        to={paths.messages}
        iconBefore={<IconMessages />}
        className={classNames('mb-auto', {
          'animate-bounce': messagesCount && messagesCount !== 0,
        })}
      ></Button>

      <Button
        category={active === 'search' ? 'posticon' : 'posticon'}
        isDisabled={active === 'search'}
        to={paths.searchLatest('')}
        iconBefore={<IconSearch />}
        className="mb-auto"
      ></Button>
    </div>
  );
};

export const MobileBottomNavigationQuery = () => {
  const { data } = useStatus();

  return (
    <MobileBottomNavigation
      messagesCount={data?.messages}
      notificationsCount={data?.notifications}
    />
  );
};
