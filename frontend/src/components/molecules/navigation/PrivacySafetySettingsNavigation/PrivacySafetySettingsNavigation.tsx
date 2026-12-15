import classNames from 'classnames';
import cntl from 'cntl';

import IconBlockUser from '@/assets/icons/block-user.svg';
import IconMute from '@/assets/icons/volume-mute.svg';
import { Button } from '@/components/atoms/buttons/Button';
import paths from '@/utils/constants/paths.constants';

export type PrivacySafetySettingsNavigationProps = {
  className?: string;
  active?: 'muted' | 'blocked';
};

const rootStyles = cntl`
  settings-navigation
  mb-24
  hidden
  lg:block
  w-full
  space-y-16
`;

export const PrivacySafetySettingsNavigation = ({
  className,
  active,
}: PrivacySafetySettingsNavigationProps) => {
  return (
    <div className={classNames(rootStyles, className)}>
      <div>
        <Button
          category={
            active === 'muted' ? 'settingsbuttonactive' : 'settingsbutton'
          }
          isDisabled={active === 'muted'}
          to={paths.settingsmutedusers}
          className="rounded-xl"
          iconBefore={<IconMute />}
        >
          Muted Users
        </Button>
      </div>
      <div>
        <Button
          category={
            active === 'blocked' ? 'settingsbuttonactive' : 'settingsbutton'
          }
          isDisabled={active === 'blocked'}
          to={paths.settingsblockedusers}
          className="rounded-xl"
          iconBefore={<IconBlockUser />}
        >
          Blocked Users
        </Button>
      </div>
    </div>
  );
};

export default PrivacySafetySettingsNavigation;
