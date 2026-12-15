import { useState, useRef, useEffect } from 'react';

import classNames from 'classnames';
import cntl from 'cntl';
import { useRouter } from 'next/router';
import CustomScroll from 'react-custom-scroll';
import { toast } from 'react-toastify';

import ExitIcon from '@/assets/icons/exit.svg';
import LiveChatIcon from '@/assets/icons/live-chat.svg';
import { ButtonIcon } from '@/components/atoms/buttons/ButtonIcon';
import { useProfile } from '@/query/useProfile';
import { useSocketSubscribes } from '@/query/useSocket';
import {
  handleSocketEvent,
  subscribeSocketEvent,
  unSubscribeSocketEvent,
} from '@/service/socket';
import { socketEventCode } from '@/utils/constants/socketEventCode.constants';

import { LiveChatForm } from '../../livechat/LiveChatForm';
import { LiveChatMsg } from '../../livechat/LiveChatMsg';

export type StudioRightPanelProps = {
  className?: string;
  streamId?: string | null;
};

const rootStyles = cntl`
  studio-right-panel
  p-16
  w-full
  lg:w-[350px]
  h-full
  border-0
  lg:border-4
  border-[#003D64]
  rounded-xl
`;

export const StudioRightPanel = ({
  className,
  streamId,
}: StudioRightPanelProps) => {
  const profileData = useProfile(true);
  const [content, setContent] = useState<string>('');
  const [editData, setEditData] = useState({
    id: '',
    message: '',
  });
  const [messages, setMessages] = useState<any[]>([]);
  const [isBlockedByAdmin, setIsBlockedByAdmin] = useState<boolean>(false);
  const [isMutedByAdmin, setIsMutedByAdmin] = useState<boolean>(false);
  const [isWarned, setIsWarned] = useState<boolean>(false);
  const router = useRouter();
  const isHost = !router.query['stream-id'];
  const [alert, setAlert] = useState<any>({});

  const [blockedList, setBlockedList] = useState<any[]>([]);
  const [mutedList, setMutedList] = useState<any[]>([]);
  const [warnedList, setWarnedList] = useState<any[]>([]);

  const [reaminTime, setRemainTime] = useState<number>(0);
  const [replyMsg, setReplyMsg] = useState<any>(null);

  const [userList, setUserList] = useState<any[]>([]);
  const [hashTagList, setHashTagList] = useState<any[]>([]);

  const socketSubscribes = useSocketSubscribes();
  const socketSubscribers = [
    {
      eventCode: socketEventCode.SOCKET_ROOM_CONNECTED,
      subscribe: socketSubscribes.roomConnected,
      updateData: setMessages,
    },
    {
      eventCode: socketEventCode.SOCKET_CHAT_HISTORY,
      subscribe: socketSubscribes.fetchChatHistory,
      updateData: setMessages,
    },
    {
      eventCode: socketEventCode.SOCKET_NEW_MESSAGE_ARRIVED,
      subscribe: socketSubscribes.newMessageArrived,
      updateData: setMessages,
    },
    {
      eventCode: socketEventCode.SOCKET_MESSAGE_EDITED,
      subscribe: socketSubscribes.messageEdited,
      updateData: setMessages,
    },
    {
      eventCode: socketEventCode.SOCKET_MESSAGE_DELETED,
      subscribe: socketSubscribes.messageDeleted,
      updateData: setMessages,
    },
    {
      eventCode: socketEventCode.SOCKET_CHAT_LIKED,
      subscribe: socketSubscribes.messageLiked,
      updateData: setMessages,
    },
    {
      eventCode: socketEventCode.SOCKET_USER_BLOCKED,
      subscribe: socketSubscribes.updateBlockList,
      updateData: setBlockedList,
    },
    {
      eventCode: socketEventCode.SOCKET_USER_MUTED,
      subscribe: socketSubscribes.updateMuteList,
      updateData: setMutedList,
    },
    {
      eventCode: socketEventCode.SOCKET_USER_WARNED,
      subscribe: socketSubscribes.updateWarnList,
      updateData: setWarnedList,
    },
    {
      eventCode: socketEventCode.SOCKET_RESPONSE_ACTIVE_USERS,
      subscribe: socketSubscribes.updateUserList,
      updateData: setUserList,
    },
    {
      eventCode: socketEventCode.SOCKET_RESPONSE_ANY_HASH_TAGS,
      subscribe: socketSubscribes.initHashTagList,
      updateData: setHashTagList,
    },
    {
      eventCode: socketEventCode.SOCKET_RESPONSE_BLOCKED_LIST,
      subscribe: socketSubscribes.initBlockList,
      updateData: setBlockedList,
    },
    {
      eventCode: socketEventCode.SOCKET_RESPONSE_MUTED_LIST,
      subscribe: socketSubscribes.initMuteList,
      updateData: setMutedList,
    },
    {
      eventCode: socketEventCode.SOCKET_RESPONSE_WARNED_LIST,
      subscribe: socketSubscribes.initWarningList,
      updateData: setWarnedList,
    },
    {
      eventCode: socketEventCode.SOCKET_ALERT,
      subscribe: socketSubscribes.alertReceived,
      updateData: setAlert,
    },
  ];
  const chatQueryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    socketSubscribers.forEach((subscribe) => {
      subscribeSocketEvent(
        subscribe.eventCode,
        subscribe.subscribe,
        subscribe.updateData
      );
    });

    return () => {
      socketSubscribers.forEach((subscribe) => {
        unSubscribeSocketEvent(subscribe.eventCode);
      });
    };
  }, []);

  useEffect(() => {
    const filteredResult = blockedList.filter((blockData: any) => {
      if (
        blockData?.isHost === true &&
        blockData?.blockedUserId === profileData?.data?.id
      )
        return true;
      return false;
    });
    if (filteredResult && filteredResult.length !== 0) {
      setIsBlockedByAdmin(true);
    } else setIsBlockedByAdmin(false);
  }, [blockedList]);

  useEffect(() => {
    const filteredResult = mutedList.filter((muteData: any) => {
      if (
        muteData?.isHost === true &&
        muteData?.mutedUserId === profileData?.data?.id
      )
        return true;
      return false;
    });
    if (filteredResult && filteredResult.length !== 0) {
      setIsMutedByAdmin(true);
    } else setIsMutedByAdmin(false);
  }, [mutedList]);

  useEffect(() => {
    warnedList.forEach((warnData: any) => {
      if (
        warnData?.isHost === true &&
        warnData?.warnedUserId === profileData?.data?.id
      ) {
        const currentDate = Number(new Date());
        const startTime = Number(warnData.startTime);
        setRemainTime(10 * 60 - Math.floor((currentDate - startTime) / 1000));
        setIsWarned(true);
      }
    });
  }, [warnedList]);

  useEffect(() => {
    if (alert.message) {
      if (alert.receiver) {
        if (profileData.data.id === alert.receiver) {
          toast(alert.message, { type: alert.type });
          setAlert({});
        }
      } else {
        toast(alert.message, { type: alert.type });
        setAlert({});
      }
    }
  }, [alert]);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setRemainTime((prev: number) => {
        if (prev > 0) return prev - 1;
        setIsWarned(false);
        return 0;
      });
    }, 1000);
    return () => {
      clearInterval(intervalId);
    };
  }, [reaminTime]);

  useEffect(() => {
    if (streamId) {
      handleSocketEvent(socketEventCode.SOCKET_ROOM_CONNECT, {
        name: profileData?.data?.username,
        id: profileData?.data?.id,
        isHost,
        streamId,
      });
    }
  }, [streamId, profileData?.data?.username]);

  useEffect(() => {
    chatQueryRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
    });
  }, [messages]);

  const onSubmit = (message: string | undefined) => {
    if (message) {
      if (editData.id) {
        handleSocketEvent(socketEventCode.SOCKET_MESSAGE_EDIT, {
          id: editData.id,
          message,
          streamId,
        });
        setEditData({ id: '', message: '' });
      } else {
        const newMessage: any = {};
        newMessage.userId = profileData.data.id;
        newMessage.streamId = streamId;
        newMessage.comment = message;
        if (replyMsg !== null) newMessage.parentId = replyMsg.id;
        setReplyMsg(null);
        handleSocketEvent(socketEventCode.SOCKET_NEW_MESSAGE, newMessage);
      }
    }
  };

  const handleEdit = (id: string, message: string) => {
    setEditData({ id, message });
    setContent(message);
  };

  const handleRemove = (id: string) => {
    handleSocketEvent(socketEventCode.SOCKET_MESSAGE_DELETE, {
      id,
      streamId,
      isHost,
    });
  };

  const handleLike = (id: string) => {
    handleSocketEvent(socketEventCode.SOCKET_CHAT_LIKE, {
      id,
      streamId,
      likedUser: profileData?.data?.id,
    });
  };

  const handleBlock = (userId: string) => {
    handleSocketEvent(socketEventCode.SOCKET_USER_BLOCK, {
      userId: profileData?.data?.id,
      blockedUserId: userId,
      streamId,
      isHost,
      isBlock: true,
    });
  };

  const handleMute = (userId: string) => {
    handleSocketEvent(socketEventCode.SOCKET_USER_MUTE, {
      userId: profileData?.data?.id,
      mutedUserId: userId,
      streamId,
      isHost,
      isMute: true,
    });
  };

  const handleWarning = (userId: string) => {
    handleSocketEvent(socketEventCode.SOCKET_USER_WARNING, {
      userId: profileData?.data?.id,
      warnedUserId: userId,
      streamId,
      isHost,
      isWarning: true,
    });
  };

  const checkIsMuted = (userId: string) => {
    const filteredMuteList = mutedList.filter(
      (muteData: any) =>
        muteData?.userId === userId &&
        muteData?.mutedUserId === profileData?.data?.id
    );
    if (filteredMuteList.length > 0) return true;
    return false;
  };

  const checkIsBlocked = (userId: string) => {
    const filteredBlockList = blockedList.filter(
      (blockData: any) =>
        blockData?.userId === userId &&
        blockData?.blockedUserId === profileData?.data?.id
    );
    if (filteredBlockList.length > 0) return true;
    return false;
  };

  const parseTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    const formattedMinutes = String(minutes).padStart(2, '0');
    const formattedSeconds = String(remainingSeconds).padStart(2, '0');

    return `${formattedMinutes}:${formattedSeconds}`;
  };

  const handleComment = () => {};

  return (
    <div className={classNames(rootStyles, className)}>
      <div className="w-full h-full flex flex-col relative">
        <div className="hidden lg:flex gap-4 items-center pb-8 border-b border-[#EBEBEB]/50">
          <LiveChatIcon className="w-6 text-primary" />
          <h1 className="text-white dark:text-white text-lg font-bold">
            Live Chat
          </h1>
        </div>
        <div className="h-full mt-8 mb-[56px] overflow-auto chat-message-query">
          {!isBlockedByAdmin && (
            <CustomScroll
              flex="1"
              allowOuterScroll
              // onScroll={(e) => {
              //   if (
              //     e.target.scrollTop === 0 &&
              //     hasPreviousPage &&
              //     onLoadPrev &&
              //     !isFetching &&
              //     !isLoading
              //   ) {
              //     onLoadPrev();
              //   }
              // }}
              keepAtBottom
              scrollTo={99999}
            >
              {messages.map(
                (item) =>
                  !checkIsBlocked(item?.from) && (
                    <LiveChatMsg
                      id={item.user.name}
                      key={item.id}
                      message={item.msg}
                      userImage={item?.user?.img}
                      userName={item?.user?.username}
                      name={item?.user?.name}
                      sentAt={item.sentAt}
                      mine={item.mine}
                      countLikes={item.countLikes}
                      parentChat={item.parentChat}
                      onEdit={() => handleEdit(item.id, item.msg)}
                      onRemove={() => handleRemove(item.id)}
                      onLike={() => handleLike(item.id)}
                      onBlock={() => handleBlock(item.from)}
                      onMute={() => handleMute(item.from)}
                      onWarning={() => handleWarning(item.from)}
                      onReply={() => setReplyMsg(item)}
                      onComment={() => handleComment()}
                      isMuted={checkIsMuted(item.from)}
                      isReply={false}
                    />
                  )
              )}
            </CustomScroll>
          )}
          <div ref={chatQueryRef}></div>
        </div>
        <div className="absolute bottom-0 w-full">
          {replyMsg && (
            <div className="bg-[#000000]/50 flex justify-between items-center p-3 rounded-t-lg">
              <LiveChatMsg
                id={replyMsg.user.name}
                key={replyMsg.id}
                message={replyMsg.msg}
                userImage={replyMsg?.user?.img}
                userName={replyMsg?.user?.username}
                name={replyMsg?.user?.name}
                sentAt={replyMsg.sentAt}
                mine={replyMsg.mine}
                countLikes={replyMsg.countLikes}
                onEdit={() => handleEdit(replyMsg.id, replyMsg.msg)}
                onRemove={() => handleRemove(replyMsg.id)}
                onLike={() => handleLike(replyMsg.id)}
                onBlock={() => handleBlock(replyMsg.from)}
                onMute={() => handleMute(replyMsg.from)}
                onWarning={() => handleWarning(replyMsg.from)}
                onComment={() => handleComment()}
                onReply={() => setReplyMsg(replyMsg)}
                isMuted={checkIsMuted(replyMsg.from)}
                isReply={true}
              />
              <ButtonIcon
                icon={<ExitIcon />}
                onClick={() => setReplyMsg(null)}
                iconClassName="fill-white"
              />
            </div>
          )}
          {!isWarned ? (
            !isMutedByAdmin &&
            !isBlockedByAdmin && (
              <>
                <LiveChatForm
                  content={content}
                  onSubmit={onSubmit}
                  userList={userList}
                  hashTagList={hashTagList}
                />
              </>
            )
          ) : (
            <div className="bg-[#000000]/50 text-white flex items-center p-[12px] w-full text-xs rounded-lg">
              <p>You cannot write a message for {parseTime(reaminTime)}min</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
