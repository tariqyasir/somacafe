import { ReactNode } from 'react';

import classNames from 'classnames';
import cntl from 'cntl';

import { Button } from '@/components/atoms/buttons/Button';
import { ThemeToggler } from '@/components/atoms/buttons/ThemeToggler';
import { logOut } from '@/utils/helpers/logOut';

import { SideNavigationQuery } from '../../navigation/SideNavigation';

export type SideMenuProps = {
  className?: string;
  children?: string | ReactNode;
  isOpen?: boolean;
  onClose?: () => void;
  onOpenPostModal: () => void;
};

const rootStyles = cntl`
  side-menu
  fixed
  top-0
  left-0
  h-full
  w-full
  pointer-events-none
  transition-colors
`;

export const SideMenu = ({
  className,
  isOpen,
  onClose,
  onOpenPostModal,
}: SideMenuProps) => {
  return (
    <div
      className={classNames(
        rootStyles,
        isOpen && 'bg-black-50 pointer-events-auto',
        className
      )}
      onClick={onClose}
    >
      <div
        className={classNames(
          'max-w-[250px] h-full bg-white dark:bg-dark p-16 relative transition-transform overflow-auto',

          !isOpen && '-translate-x-full'
        )}
        onClick={(e) => {
          e.stopPropagation();
        }}
      >
        <SideNavigationQuery onOpenPostModal={onOpenPostModal} isMobile />
        <ThemeToggler />
        <div className="sticky bottom-0 py-[8px] bg-white dark:bg-dark">
          <Button className="button-mobile-logout" onClick={logOut}>
            Logout
          </Button>
        </div>
      </div>
    </div>
  );
};
