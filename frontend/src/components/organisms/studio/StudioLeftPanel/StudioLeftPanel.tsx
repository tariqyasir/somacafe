import classNames from 'classnames';
import cntl from 'cntl';
import Webcam from 'react-webcam';

import IconCopy from '@/assets/icons/clipboard.svg';
import IconInviteGuest from '@/assets/icons/invite-guest.svg';
import IconPlus from '@/assets/icons/plus.svg';
import IconWebcamCheck from '@/assets/icons/webcam-check.svg';
import IconWebcamClose from '@/assets/icons/webcam-close.svg';
import { Button } from '@/components/atoms/buttons/Button';
import { Dropdown } from '@/components/molecules/common/Dropdown';
import { useProfile } from '@/query/useProfile';

export type StudioLeftPanelProps = {
  className?: string;
  streamId?: string | null;
  handleNewLink: () => void;
};

const rootStyles = cntl`
  studio-left-panel
  p-24
  flex
  flex-col
  relative
  space-y-[24px]
  border
  border-4
  border-[#003D64]
  rounded-xl
  w-[240px]
  h-full
`;

export const StudioLeftPanel = ({
  className,
  streamId,
  handleNewLink,
}: StudioLeftPanelProps) => {
  const { data } = useProfile(true);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(
      `${window.location.origin}/streaming/start-streaming?stream-id=${
        streamId || ''
      }`
    );
  };
  return (
    <div className={classNames(rootStyles, className)}>
      <div className="flex w-full justify-center gap-4 border-b border-[#EBEBEB]/50 pb-6">
        <IconInviteGuest className="h-[28px] fill-primary" />
        <h1 className="text-white text-xl">Invite Guests</h1>
      </div>
      <div className="text-[18px] font-bold text-white">
        <Dropdown
          className="flex justify-center items-center"
          minWidth={420}
          maxWidth={420}
          trigger={
            <Button
              className="!rounded-xl text-md font-medium"
              iconAfter={<IconPlus className="h-[18px] fill-white" />}
            >
              Invite Guests
            </Button>
          }
        >
          <div className="w-full bg-white p-16 space-y-16 text-black">
            <div className="flex justify-between items-center">
              <IconPlus className="w-[18px] fill-primary items-center justify-center" />
              <div className="flex gap-2">
                Invite up to 5 guests.
                <button className="underline">Upgrade for more</button>
              </div>
              <button className="w-24 bg-primary p-1 rounded-md ">
                <IconWebcamClose className=" fill-white " />
              </button>
            </div>
            <div className="border border-[#D9D9D9] rounded-xl p-3 flex justify-between items-center">
              <input
                className="bg-transparent outline-none focus:outline-none w-80 overflow-hidden"
                disabled
                value={`${
                  window.location.origin
                }/streaming/start-streaming?stream-id=${streamId || ''}`}
              />
              <button className="w-24" onClick={handleCopyLink}>
                <IconCopy className="text-primary" />
              </button>
            </div>
            <div className="flex gap-2">
              <h2>Need a new link?</h2>
              <button className="underline" onClick={handleNewLink}>
                Refresh
              </button>
            </div>
          </div>
        </Dropdown>
      </div>
      <div className="flex flex-col gap-5 w-full h-full py-2 overflow-y-auto">
        <div className="flex flex-col gap-4 w-full relative">
          <h1 className="text-white-50 text-sm">@{data?.username}</h1>
          <div className="w-full max-h-[100px] relative flex items-center overflow-hidden border border-white/50  rounded-md">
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
    </div>
  );
};
