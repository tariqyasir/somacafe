import classNames from 'classnames';
import cntl from 'cntl';

import { Button } from '@/components/atoms/buttons/Button';
import paths from '@/utils/constants/paths.constants';

export type AdminDashboardNavigationProps = {
  className?: string;
  active?: 'today' | 'yesterday' | 'week' | 'month' | 'quarter' | 'year';
};

const rootStyles = cntl`
  admin-dashboard-navigation
`;

export const AdminDashboardNavigation = ({
  className,
  active,
}: AdminDashboardNavigationProps) => {
  return (
    <div className={classNames(rootStyles, className)}>
      <div className="flex flex-row w-full md:space-x-1">
        <div className="w-1/5">
          <Button
            category={active === 'today' ? 'tertiaryactive' : 'tertiary'}
            isDisabled={active === 'today'}
            className="mb-auto"
            to={paths.dashboard}
          >
            Today
          </Button>
        </div>
        <div className="w-1/5">
          <Button
            category={active === 'yesterday' ? 'tertiaryactive' : 'tertiary'}
            isDisabled={active === 'yesterday'}
            className="mb-auto"
            to={paths.dashboard}
          >
            Yesterday
          </Button>
        </div>
        <div className="w-1/5">
          <Button
            category={active === 'week' ? 'tertiaryactive' : 'tertiary'}
            isDisabled={active === 'week'}
            className="mb-auto"
            to={paths.dashboard}
          >
            Week
          </Button>
        </div>
        <div className="w-1/5">
          <Button
            category={active === 'month' ? 'tertiaryactive' : 'tertiary'}
            isDisabled={active === 'month'}
            className="mb-auto"
            to={paths.dashboard}
          >
            Month
          </Button>
        </div>
        <div className="w-1/5">
          <Button
            category={active === 'quarter' ? 'tertiaryactive' : 'tertiary'}
            isDisabled={active === 'quarter'}
            className="mb-auto"
            to={paths.dashboard}
          >
            Quarter
          </Button>
        </div>
        <div className="w-1/5">
          <Button
            category={active === 'year' ? 'tertiaryactive' : 'tertiary'}
            isDisabled={active === 'year'}
            className="mb-auto"
            to={paths.dashboard}
          >
            Year
          </Button>
        </div>
      </div>
    </div>
  );
};
