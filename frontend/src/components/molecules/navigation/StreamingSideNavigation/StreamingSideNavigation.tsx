import { ReactNode } from 'react';

import classNames from 'classnames';
import cntl from 'cntl';

import IconSideBarExit from '@/assets/icons/exit.svg';
import IconSideBarPanel from '@/assets/icons/sidebarpanel.svg';
import { Button } from '@/components/atoms/buttons/Button';

import { StreaminigModuleNavigation } from '../StreaminigModuleNavigation';

export type StreamingSideNavigationProps = {
  className?: string;
  children?: string | ReactNode;
  isOpen?: boolean;
  onClose: () => void;
  handleThumbnailNavigationOpen?: () => void;
  onOpenPostModal: () => void;
};

const rootStyles = cntl`
streaming-side-navigation
  z-40
  fixed
  top-0
  left-0
  h-full
  w-full
  pointer-events-none
  transition-colors
`;

export const StreamingSideNavigation = ({
  className,
  isOpen,
  onClose,
  onOpenPostModal,
  handleThumbnailNavigationOpen,
}: StreamingSideNavigationProps) => {
  return (
    <div
      className={classNames(
        rootStyles,
        isOpen && 'pointer-events-auto',
        className
      )}
      onClick={onClose}
    >
      <div
        className={classNames(
          'w-screen h-full flex flex-col justify-between bg-gradient-to-b from-[#000000]/90 to-[#000000]/80 px-12 relative transition-transform overflow-auto',

          !isOpen && '-translate-x-full'
        )}
        onClick={(e) => {
          e.stopPropagation();
        }}
      >
        <div className="flex justify-between w-full">
          <Button
            category="link"
            className="!text-white w-fit font-bold text-lg py-8 px-12 flex items-center gap-2"
            onClick={onClose}
          >
            <IconSideBarPanel className="w-16 h-16 fill-current" />
            Menu
          </Button>
          <Button
            category="link"
            className="!text-white w-fit font-bold text-lg py-8 px-12"
            onClick={onClose}
          >
            <IconSideBarExit className="w-16 h-16 fill-current " />
          </Button>
        </div>
        <div>
          <StreaminigModuleNavigation
            handleThumbnailNavigationOpen={
              handleThumbnailNavigationOpen || onOpenPostModal
            }
            onOpenPostModal={onOpenPostModal}
            handleClose={onClose}
            isMobile
          />
          <div className="w-full px-16 mb-24">
            <Button
              className="!rounded-xl bg-primary/0 border border-current !text-white "
              onClick={onClose}
            >
              Cancel
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
