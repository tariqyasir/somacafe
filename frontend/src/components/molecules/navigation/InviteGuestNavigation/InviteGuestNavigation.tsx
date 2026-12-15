import React from 'react';

import classNames from 'classnames';
import cntl from 'cntl';
import Webcam from 'react-webcam';

import IconSideBarExit from '@/assets/icons/exit.svg';
import IconInviteGuest from '@/assets/icons/invite-guest.svg';
import IconPlus from '@/assets/icons/plus.svg';
import IconWebcamCheck from '@/assets/icons/webcam-check.svg';
import IconWebcamClose from '@/assets/icons/webcam-close.svg';
import { Button } from '@/components/atoms/buttons/Button';
import { useProfile } from '@/query/useProfile';

export interface IInviteGuestNavigationProps {
  className?: string;
  isOpen?: boolean;
  handleClose?: () => void;
  handleLinkNavigationOpen?: () => void;
}

const rootStyles = cntl`
invite-guest-navigation
  z-20
  fixed
  bottom-0
  left-0
  h-full
  w-full
  pointer-events-none
  transition-colors
`;

export const InviteGuestNavigation: React.FC<IInviteGuestNavigationProps> = ({
  className,
  isOpen,
  handleClose,
  handleLinkNavigationOpen,
}) => {
  const { data } = useProfile(true);

  return (
    <div
      className={classNames(
        rootStyles,
        isOpen && 'pointer-events-auto',
        className
      )}
    >
      <div
        className={classNames(
          'w-screen h-full top-0 flex flex-col justify-between bg-gradient-to-b from-[#000000]/90 to-[#000000]/80 px-12 py-8 relative transition-transform overflow-auto',
          !isOpen && 'translate-y-full'
        )}
        onClick={(e) => {
          e.stopPropagation();
        }}
      >
        <div className="flex justify-between w-full">
          <Button
            category="link"
            className="w-fit font-bold text-xl !text-white py-8 px-12 flex items-center gap-2"
            onClick={handleClose}
          >
            <IconInviteGuest className="w-24 h-24 fill-primary" />
            Invite Guests
          </Button>
          <Button
            category="link"
            className="w-fit font-bold text-lg py-8 px-12 !text-white"
            onClick={handleClose}
          >
            <IconSideBarExit className="w-16 h-16 fill-current " />
          </Button>
        </div>
        <div className="grid grid-cols-2 h-[calc(100vh-200px)]">
          <div className="h-[120px] flex flex-col gap-4 w-full">
            <h1 className="text-white-50 text-sm">@{data?.username}</h1>
            <div className="w-full relative flex items-center overflow-hidden border border-white/50  rounded-md">
              <Webcam className="w-full" />
              <div className="absolute w-full h-full top-0 left-0 flex justify-center items-center bg-black/50">
                <div className="flex gap-5 h-24">
                  <button>
                    <IconWebcamCheck className="h-24 fill-white" />
                  </button>
                  <div className="border border-[#EBEBEB] h-full"></div>
                  <button>
                    <IconWebcamClose className="h-24 fill-white" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="w-full flex flex-col gap-12 mb-12">
          <div className="w-full px-16 ">
            <Button
              className="!rounded-xl bg-primary text-white flex gap-4"
              onClick={handleLinkNavigationOpen}
            >
              Invite Guests
              <IconPlus className="w-[14px] ms-8 fill-white items-center justify-center" />
            </Button>
          </div>
          <div className="w-full px-16">
            <Button
              className="!rounded-xl bg-primary/0 border border-current text-white "
              onClick={handleClose}
            >
              Cancel
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
