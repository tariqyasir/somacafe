import React from 'react';

import classNames from 'classnames';
import cntl from 'cntl';

import IconCopy from '@/assets/icons/clipboard.svg';
import IconSideBarExit from '@/assets/icons/exit.svg';
import IconInviteGuest from '@/assets/icons/invite-guest.svg';
import { Button } from '@/components/atoms/buttons/Button';

export interface IInviteLinkNavigation {
  className?: string;
  isOpen: boolean;
  streamId?: string;
  handleClose: () => void;
  handleNewLink: () => void;
}

const rootStyles = cntl`
invite-link-navigation
  z-30
  fixed
  bottom-0
  left-0
  h-full
  w-full
  bg-gradient-to-b
  from-[#000000]/20
  to-[#000000]/80
  pointer-events-none
  transition-colors
`;

export const InviteLinkNavigation: React.FC<IInviteLinkNavigation> = ({
  className,
  isOpen,
  streamId,
  handleClose,
  handleNewLink,
}) => {
  const handleCopyLink = () => {
    navigator.clipboard.writeText(
      `${window.location.origin}/streaming/start-streaming?stream-id=${
        streamId || ''
      }`
    );
  };
  return (
    <div
      className={classNames(
        rootStyles,
        isOpen ? 'pointer-events-auto' : 'hidden',
        className
      )}
    >
      <div className="w-full h-full relative">
        <div
          className={classNames(
            'w-screen h-[300px] absolute bottom-[300px] flex flex-col justify-between bg-[#000000]/95 px-12 py-8 transition-transform overflow-auto',
            isOpen && 'translate-y-full pointer-events-auto'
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
          <div>
            <div className="flex flex-col gap-12 justify-between">
              <div className="flex gap-2">
                Invite up to 5 guests.
                <button className="underline">Upgrade for more</button>
              </div>
              <div className="border border-[#D9D9D9] rounded-xl p-2 flex justify-between items-center bg-white">
                <input
                  className="bg-transparent outline-none focus:outline-none w-80 overflow-hidden text-dark"
                  disabled
                  value={`${
                    window.location.origin
                  }/streaming/start-streaming?stream-id=${streamId || ''}`}
                />
                <button className="w-24">
                  <IconCopy className="text-primary" onClick={handleCopyLink} />
                </button>
              </div>
              <div className="flex gap-2">
                <h2>Need a new link?</h2>
                <button className="underline" onClick={handleNewLink}>
                  Refresh
                </button>
              </div>
            </div>
          </div>
          <div className="w-full px-16 mb-10">
            <Button
              className="!rounded-xl bg-primary text-white "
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
