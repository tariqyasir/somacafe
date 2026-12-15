import React, { useEffect, useMemo, useState } from 'react';

import classNames from 'classnames';
import cntl from 'cntl';
import { useRouter } from 'next/router';
import CustomScroll from 'react-custom-scroll';

import IconArrow from '@/assets/icons/arrow-down.svg';
import { ButtonIcon } from '@/components/atoms/buttons/ButtonIcon';
import { Spinner } from '@/components/atoms/common/Spinner';
import { MessangerHeader } from '@/components/molecules/messanger/MessangerHeader';
import { MessangerMessage } from '@/components/molecules/messanger/MessangerMessage';
import { MessangerUserInfo } from '@/components/molecules/messanger/MessangerUserInfo';
import { useMessages, useRoom } from '@/query/useMessages';
import { InfinityMessagesTypes } from '@/utils/constants/types/infinityMessages.types';
import { RoomMetaTypes } from '@/utils/constants/types/roomMeta.types';

import { FormMessages } from '../../forms/FormMessages';

export type MessangerChatProps = {
  className?: string;
  id: string | undefined | string[];
  data?: InfinityMessagesTypes;
  dataRoom?: RoomMetaTypes;
  hasPreviousPage?: boolean;
  onLoadPrev?: () => void;
  onButtonClick?: () => void;
  onEdit: (id: string, message: string) => void;
  onRemove: (id: string) => void;
  isLoading?: boolean;
  onPostMessage?: any;
  onUpdateMessage?: any;
  onRemoveMessage?: any;
  onSubmit: (message: string) => void;
  editData: EditDataType;
  isFetching?: boolean;
  isModal?: boolean;
};

type EditDataType = {
  id: string;
  message: string;
};

const rootStyles = cntl`
  messanger-chat
  h-full
  relative
`;

export const MessangerChat = ({
  className,
  data,
  dataRoom,
  id,
  hasPreviousPage,
  onLoadPrev,
  onRemove,
  onEdit,
  isLoading,
  editData,
  onSubmit,
  isFetching,
  isModal,
}: MessangerChatProps) => {
  const user = !dataRoom?.isGroup ? dataRoom?.users?.[0] : null;
  const form = useMemo(() => {
    return (
      <FormMessages
        className={classNames(
          'absolute left-0 w-full',
          isModal ? 'bottom-[8px]' : 'bottom-0'
        )}
        onSubmit={onSubmit}
        content={editData?.message || ''}
      />
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editData]);

  if (isLoading) return <Spinner />;

  return (
    <div className={classNames(rootStyles, className)}>
      {!isModal && (
        <MessangerHeader
          title={
            dataRoom?.isGroup ? dataRoom?.title : dataRoom?.user?.displayName
          }
          subtitle={dataRoom?.user?.username}
          image={dataRoom?.user?.ava_src}
          roomId={id}
        />
      )}

      <CustomScroll
        flex="1"
        allowOuterScroll
        onScroll={(e) => {
          if (
            e.target.scrollTop === 0 &&
            hasPreviousPage &&
            onLoadPrev &&
            !isFetching &&
            !isLoading
          ) {
            onLoadPrev();
          }
        }}
        keepAtBottom
        scrollTo={99999}
      >
        <div
          className={classNames('flex flex-col space-y-16 md:p-24 ', {
            'justify-center items-center': !data,
            'h-[calc(var(--app-height)-220px-env(safe-area-inset-bottom))] lg:h-[calc(var(--app-height)-200px)]':
              !isModal,
            'h-[350px]': isModal,
          })}
        >
          {user && !isModal && (
            <MessangerUserInfo
              name={user.displayName}
              nickname={user.username}
              createdAt={user.created_at}
              followers={user.followers_count}
              following={user.following_count}
            />
          )}
          {hasPreviousPage && !isFetching && (
            <ButtonIcon
              className="rotate-180 m-auto"
              icon={<IconArrow />}
              onClick={onLoadPrev}
            />
          )}
          {isFetching && <Spinner />}
          {data?.pages.map((page) => (
            <React.Fragment key={`${id}-${page.prevCursor}`}>
              {page?.data?.map((item) => {
                return (
                  <MessangerMessage
                    id={item.user.name}
                    key={item.id}
                    message={item.msg}
                    userImage={item?.user?.img}
                    userName={item?.user?.username}
                    name={item?.user?.name}
                    sentAt={item.sentAt}
                    mine={item.mine}
                    onEdit={() => onEdit(item.id, item.msg)}
                    onRemove={() => onRemove(item.id)}
                    seen={item.seen}
                  />
                );
              })}
            </React.Fragment>
          ))}
        </div>
      </CustomScroll>
      {form}
    </div>
  );
};

export const MessangerChatQuery = (props: any) => {
  const { messages, postMessage, removeMessage, editMessage } = useMessages(
    props.id
  );
  const { data: dataRoom } = useRoom(props.id);

  const [editData, setEditData] = useState({ message: '', id: '' });
  const { query } = useRouter();

  function resetEdit() {
    setEditData({ message: '', id: '' });
  }

  useEffect(() => {
    if (query.room_id) {
      resetEdit();
    }
  }, [query.room_id]);

  function handleEdit(id: string, message: string) {
    setEditData({ id, message });
  }

  function handleSubmit(msg: string) {
    if (editData.id) {
      resetEdit();
      editMessage.mutateAsync({ id: editData.id, message: msg });
    } else {
      postMessage.mutateAsync(msg);
    }
  }

  return (
    <MessangerChat
      data={messages.data}
      onLoadPrev={messages.fetchPreviousPage}
      dataRoom={dataRoom}
      onEdit={handleEdit}
      onSubmit={handleSubmit}
      onRemove={removeMessage.mutateAsync}
      hasPreviousPage={messages.hasPreviousPage}
      isFetching={messages.isFetchingPreviousPage}
      isLoading={messages.isLoading}
      editData={editData}
      id={props.id}
      {...props}
    />
  );
};
