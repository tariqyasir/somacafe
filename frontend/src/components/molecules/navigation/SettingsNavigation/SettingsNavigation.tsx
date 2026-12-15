import classNames from 'classnames';
import cntl from 'cntl';

import IconBug from '@/assets/icons/bug.svg';
import IconEmoji from '@/assets/icons/emojipicker.svg';
import IconLiveStreaming from '@/assets/icons/livestreaming.svg';
import IconMyStyle from '@/assets/icons/mystyle.svg';
import IconNotification from '@/assets/icons/notification.svg';
import IconProfile from '@/assets/icons/profile.svg';
import IconSettings from '@/assets/icons/settings.svg';
import IconPrivacy from '@/assets/icons/spy.svg';
import { Button } from '@/components/atoms/buttons/Button';
import { Title } from '@/components/atoms/common/Title';
import paths from '@/utils/constants/paths.constants';

export type SettingsNavigationActiveType =
  | 'profile'
  | 'notifications'
  | 'streaming'
  | 'payments'
  | 'account'
  | 'privacy'
  | 'mystyle'
  | 'transactions'
  | 'membertips'
  | 'bug'
  | 'emoji';

export type SettingsNavigationProps = {
  className?: string;
  active?: SettingsNavigationActiveType;
};

const rootStyles = cntl`
  settings-navigation
  mb-24
  max-w-[300px]
  min-w-[300px]
  hidden
  lg:block
`;

export const SettingsNavigation = ({
  className,
  active,
}: SettingsNavigationProps) => {
  return (
    <div className={classNames(rootStyles, className)}>
      <div className="hidden lg:flex justify-start h-[55px] items-center border-b border-dark/5 dark:border-white/5 mb-[24px] py-[16px]">
        <Title icon={<IconSettings />}>Settings</Title>
      </div>
      <div className="divide-y dark:lg:divide-dark-50 lg:divide-white-50 pr-[16px]">
        <div className="pb-[16px] space-y-[8px]">
          <p className="text-grey text-10 italic">General Settings / Setup</p>
          <Button
            category={
              active === 'account' ? 'settingsbuttonactive' : 'settingsbutton'
            }
            to={paths.youraccount}
            className="rounded-xl"
            iconBefore={<IconProfile />}
          >
            Your account
          </Button>
          <Button
            category={
              active === 'privacy' ? 'settingsbuttonactive' : 'settingsbutton'
            }
            to={paths.privacyandsettings}
            className="rounded-xl"
            iconBefore={<IconPrivacy />}
          >
            Privacy and Safety
          </Button>
          <Button
            category={
              active === 'notifications'
                ? 'settingsbuttonactive'
                : 'settingsbutton'
            }
            to={paths.settingsNotifications}
            className="rounded-xl"
            iconBefore={<IconNotification />}
          >
            Notifications
          </Button>
          <Button
            category={
              active === 'streaming' ? 'settingsbuttonactive' : 'settingsbutton'
            }
            to={paths.settingsStreaming}
            className="rounded-xl"
            iconBefore={<IconLiveStreaming />}
          >
            Streaming
          </Button>
        </div>
        <div className="py-[16px]">
          <p className="text-grey text-10 italic">Soma Personalisation</p>
          <Button
            category={
              active === 'mystyle' ? 'settingsbuttonactive' : 'settingsbutton'
            }
            to={paths.mystyle}
            className="rounded-xl"
            iconBefore={<IconMyStyle />}
          >
            Soma Style
          </Button>
          <Button
            category={
              active === 'emoji' ? 'settingsbuttonactive' : 'settingsbutton'
            }
            to={paths.settingsEmoji}
            className="rounded-xl"
            iconBefore={<IconEmoji />}
          >
            Soma Emoji
          </Button>
        </div>
        <div className="py-[16px]">
          <p className="text-grey text-10 italic">Soma support</p>
          <Button
            category={
              active === 'bug' ? 'settingsbuttonactive' : 'settingsbutton'
            }
            to={paths.settingsBugReport}
            className="rounded-xl"
            iconBefore={<IconBug />}
          >
            Report a bug
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SettingsNavigation;
