import { ReactNode, useState } from 'react';

import classNames from 'classnames';
import cntl from 'cntl';
import { useRouter } from 'next/router';

import { Button } from '@/components/atoms/buttons/Button';
import { ButtonClose } from '@/components/atoms/buttons/ButtonClose';
import { Title } from '@/components/atoms/common/Title';
import {
  BlockUser,
  BlockUserQuery,
} from '@/components/molecules/blocks/BlockUser';
import { Modal, useModal } from '@/components/molecules/common/Modal';
import { MessangerBack } from '@/components/molecules/messanger/MessangerBack';
import {
  useRooms,
  useRoom,
  useRoomActions,
  useSearch,
} from '@/query/useMessages';
import { useSession } from '@/query/useSession';
import paths from '@/utils/constants/paths.constants';
import { RoomMetaTypes } from '@/utils/constants/types/roomMeta.types';
import { SearchTypes } from '@/utils/constants/types/search.types';

import { FormEditRoom } from '../../forms/FormEditRoom';
import { MessangerSearch } from '../MessangerSearch';

export type MessangerGroupInfoProps = {
  className?: string;
  children?: string | ReactNode;
  dataRoom?: RoomMetaTypes;
  dataSearch: SearchTypes[];
  onAddUsers: (roomId?: string, users?: string[]) => void;
  sessionId?: string;
  onSearch: (value: string) => void;
  onRemoveUser: (roomId?: string, userId?: string) => void;
  onHideRoom: (roomId?: string) => void;
  onUpdateRoom: (roomId?: string, name?: string) => void;
  roomName?: string;
};

const rootStyles = cntl`
  messanger-group-info
  w-full
`;

export const MessangerGroupInfo = ({
  className,
  onAddUsers,
  onRemoveUser,
  dataRoom,
  sessionId,
  dataSearch,
  onSearch,
  onHideRoom,
  roomName,
  onUpdateRoom,
}: MessangerGroupInfoProps) => {
  const { isOpen, openModal, closeModal } = useModal();
  const { replace } = useRouter();

  const [actionType, setActionType] = useState('');

  const [currentRemoveUser, setCurrentRemoveUser] = useState<any>(null);

  const isCreator = sessionId === dataRoom?.user?.userId;

  if (!dataRoom || !sessionId) return null;

  function getModalContent() {
    if (actionType === 'add' && isCreator) {
      return (
        <MessangerSearch
          onCreate={(values: any) => {
            if (onAddUsers) onAddUsers(dataRoom?.id, values.userIds);
            closeModal();
          }}
          data={dataSearch}
          isUsersAdding
          onSearch={onSearch}
        />
      );
    }

    if (
      actionType === 'remove' ||
      actionType === 'leave' ||
      actionType === 'hide'
    ) {
      return (
        <div className="flex items-center space-x-[8px]">
          <Button
            onClick={() => {
              if (actionType === 'remove') {
                onRemoveUser(dataRoom?.id, currentRemoveUser.id);
              } else if (actionType === 'hide' || actionType === 'leave') {
                onHideRoom(dataRoom?.id);
              }

              closeModal();
            }}
          >
            Yes
          </Button>
          <Button category="secondary" onClick={closeModal}>
            No
          </Button>
        </div>
      );
    }

    return null;
  }

  function getModalHeader() {
    if (actionType === 'remove') {
      return `Remove @${currentRemoveUser.username} from chat?`;
    }
    if (
      actionType === 'leave' ||
      actionType === 'remove' ||
      actionType === 'hide'
    ) {
      return 'Are you sure?';
    }

    return null;
  }

  return (
    <div className={classNames(rootStyles, className)}>
      <MessangerBack
        onClick={
          // @ts-ignore
          dataRoom ? () => replace(paths.message(dataRoom?.id)) : undefined
        }
        className="hidden lg:flex"
        title="Group info"
      />
      {dataRoom?.users && dataRoom.users.length > 1 && isCreator && (
        <>
          <Title className="py-[16px]">Room name</Title>
          <FormEditRoom
            onSubmit={(value) => {
              onUpdateRoom(dataRoom?.id, value);
            }}
            initialValues={{ name: roomName }}
          />
        </>
      )}
      <Title className="py-[16px]">People</Title>

      {dataRoom && (
        <div className="space-y-[8px]">
          {dataRoom.user && (
            <BlockUser
              image={dataRoom.user.ava_src}
              key={dataRoom.user.userId}
              username={`${dataRoom.user.displayName} (owner)`}
              name={dataRoom.user.username}
            />
          )}
          {dataRoom?.users?.map((item: any) => (
            <div
              key={item.id}
              className="flex items-center justify-between w-full space-x-[8px]"
            >
              <BlockUserQuery
                image={item.ava_src}
                className="w-full"
                username={item.displayName}
                name={item.username}
                id={item.id}
                isFollow={item.id !== sessionId}
                isFollowing={item.isFollowed}
              />
              {isCreator && (
                <ButtonClose
                  onClick={() => {
                    setCurrentRemoveUser(item);
                    setActionType('remove');
                    openModal();
                  }}
                />
              )}
            </div>
          ))}
          <div className="pt-[16px] space-x-[8px] flex">
            {isCreator ? (
              <>
                <Button
                  onClick={() => {
                    setActionType('add');
                    openModal();
                  }}
                >
                  Add user
                </Button>
                <Button
                  category="delete"
                  onClick={() => {
                    setActionType('hide');
                    openModal();
                  }}
                >
                  Delete room
                </Button>
              </>
            ) : (
              <Button
                category="delete"
                onClick={() => {
                  setActionType('leave');
                  openModal();
                }}
              >
                Leave room
              </Button>
            )}
          </div>
        </div>
      )}
      <Modal header={getModalHeader()} isOpen={isOpen} onClose={closeModal}>
        {getModalContent()}
      </Modal>
    </div>
  );
};

export const MessangerGroupInfoQuery = (props: any) => {
  const { data: dataRooms } = useRooms();
  const { data: dataRoom } = useRoom();
  const { addUsers, removeUser, hideRoom, updateRoom } = useRoomActions();
  const { data: dataSession } = useSession();
  const { handleSearch, data: dataSearch } = useSearch();

  return (
    <MessangerGroupInfo
      onUpdateRoom={(roomId, name) => {
        updateRoom.mutateAsync({ roomId, name });
      }}
      onAddUsers={(roomId, users) => {
        addUsers.mutate({ roomId, users });
      }}
      onHideRoom={hideRoom.mutate}
      onRemoveUser={(roomId, userId) => {
        removeUser.mutate({ roomId, userId });
      }}
      dataRoom={dataRoom}
      sessionId={dataSession?.user?.id}
      dataSearch={dataSearch}
      onSearch={handleSearch}
      roomName={dataRooms?.currentRoom?.topic}
      {...props}
    />
  );
};
