import classNames from 'classnames';
import cntl from 'cntl';

import { Button } from '@/components/atoms/buttons/Button';
import paths from '@/utils/constants/paths.constants';

export type NotificationNavigationProps = {
  className?: string;
  active?: 'all' | 'mentions';
};

const rootStyles = cntl`
  notification-navigation
  mb-12
`;

export const NotificationNavigation = ({
  className,
  active,
}: NotificationNavigationProps) => {
  return (
    <div className={classNames(rootStyles, className)}>
      <div className="flex flex-row w-full md:space-x-1">
        <div className="w-1/2">
          {' '}
          <Button
            category={active === 'all' ? 'tertiaryactive' : 'tertiary'}
            isDisabled={active === 'all'}
            to={paths.notifications}
            className="mb-auto"
          >
            All
          </Button>
        </div>
        <div className="w-1/2">
          {' '}
          <Button
            category={active === 'mentions' ? 'tertiaryactive' : 'tertiary'}
            isDisabled={active === 'mentions'}
            to={paths.notificationmentions}
          >
            Mentions
          </Button>
        </div>
      </div>
    </div>
  );
};
