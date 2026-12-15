import { ReactNode, useState } from 'react';

import classNames from 'classnames';

import IconArrow from '@/assets/icons/arrow-down.svg';
import { ButtonBack } from '@/components/atoms/buttons/ButtonBack';
import { useRoom } from '@/query/useMessages';
import { stopPrevent } from '@/utils/helpers/preventClick';

import { MessangerChatQuery } from '../../messanger/MessangerChat';
import { MessangerRoomsQuery } from '../../messanger/MessangerRooms';

export type MessangerModalProps = {
  className?: string;
  children?: string | ReactNode;
};

export const MessangerModal = ({
  className,
  children,
}: MessangerModalProps) => {
  const [open, setOpen] = useState(false);
  const [roomId, setRoomId] = useState('');
  const { data: dataRoom } = useRoom(roomId);

  return (
    <div
      className={classNames(
        'hidden xl:block shadow-primary fixed z-50 translate-y-[400px] h-[450px] transition bg-white dark:bg-dark w-[400px] rounded-t-xl bottom-0 right-[60px]',
        {
          'translate-y-0': open,
        },
        className
      )}
    >
      <div
        onClick={() => (open ? setOpen(false) : setOpen(true))}
        className="bg-white dark:bg-dark-lighten rounded-t-xl z-10 cursor-pointer h-[50px] flex items-center justify-between px-[16px]"
      >
        {roomId ? (
          <>
            <div className="flex items-center space-x-[4px]">
              <ButtonBack
                onClick={(e) => {
                  stopPrevent(e);
                  setRoomId('');
                }}
              />
              <div className="font-bold">
                {dataRoom?.user?.displayName || 'Messaging'}
              </div>
            </div>
          </>
        ) : (
          <div className="font-bold">Messages</div>
        )}
        <div>
          <IconArrow
            className={classNames(
              'fill-current text-primary w-[16px] h-[16px] transition-transform',
              {
                'rotate-180': !open,
              }
            )}
          />
        </div>
      </div>
      {children}
      <div className="h-[400px] px-[16px]">
        {open && (
          <>
            {roomId ? (
              <MessangerChatQuery id={roomId} isModal />
            ) : (
              <MessangerRoomsQuery
                className="max-h-full overflow-auto"
                onClickRoom={(id) => setRoomId(id)}
                isModal
              />
            )}
          </>
        )}
      </div>
    </div>
  );
};
