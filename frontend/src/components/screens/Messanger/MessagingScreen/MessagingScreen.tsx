import classNames from 'classnames';

import { MessangerLayout } from '@/components/layout/MessangerLayout';
import { Meta } from '@/components/layout/Meta';
import { MessangerSelectMessage } from '@/components/molecules/messanger/MessangerSelectMessage';
import { MessangerChatQuery } from '@/components/organisms/messanger/MessangerChat';
import { MessangerRoomsQuery } from '@/components/organisms/messanger/MessangerRooms';
import { RoomMetaTypes } from '@/utils/constants/types/roomMeta.types';

export type MessagingScreenProps = {
  dataRoom?: RoomMetaTypes;
  isMainScreen?: boolean;
};

export const MessagingScreen = ({
  dataRoom,
  isMainScreen,
}: MessagingScreenProps) => {
  return (
    <MessangerLayout
      title={dataRoom?.user?.displayName || 'Messaging'}
      meta={<Meta title="Messaging" description="Messaging page" />}
    >
      <MessangerRoomsQuery
        className={classNames(
          'lg:block w-full lg:pr-[16px] lg:max-w-[400px]',
          !isMainScreen && 'hidden'
        )}
      />

      {!isMainScreen ? (
        <div className="w-full lg:pl-16 flex flex-col relative">
          <MessangerChatQuery />
        </div>
      ) : (
        <MessangerSelectMessage
          className={classNames(isMainScreen && 'hidden lg:flex')}
        />
      )}
    </MessangerLayout>
  );
};
