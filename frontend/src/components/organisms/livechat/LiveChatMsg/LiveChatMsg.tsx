import { useEffect, useState } from 'react';

import clsx from 'classnames';
import cntl from 'cntl';
import moment from 'moment';
import { useRouter } from 'next/router';

import IconUserFollow from '@/assets/icons/chat-follow.svg';
import IconChatLike from '@/assets/icons/chat-like.svg';
import IconEllipsis from '@/assets/icons/chat-more.svg';
import IconChatLikes from '@/assets/icons/chatlike.svg';
import IconDeletePost from '@/assets/icons/delete.svg';
import IconEmojiComment from '@/assets/icons/emoji-comment.svg';
import IconGifComment from '@/assets/icons/gif-comment.svg';
import IconEditPosts from '@/assets/icons/posts.svg';
import IconReplyMsg from '@/assets/icons/reply-msg.svg';
import IconBlockUser from '@/assets/icons/user-block.svg';
import IconMuteUser from '@/assets/icons/user-mute.svg';
import IconTimeOutUser from '@/assets/icons/user-timeout.svg';
import { Button } from '@/components/atoms/buttons/Button';
import { ButtonIcon } from '@/components/atoms/buttons/ButtonIcon';
import { Link } from '@/components/atoms/common/Link';
import { Dropdown } from '@/components/molecules/common/Dropdown';
import { Modal } from '@/components/molecules/common/Modal';
import paths from '@/utils/constants/paths.constants';
import { parseHTMLMessages } from '@/utils/helpers/parseHTMLMessages';

export interface ILiveChatMsg {
  className?: string;
  id: string;
  mine: boolean;
  userName: string;
  name?: string;
  userImage: string;
  message: string;
  sentAt?: string;
  countLikes?: number;
  isMuted: boolean;
  isReply: boolean;
  parentChat?: any;
  onRemove: () => void;
  onEdit: () => void;
  onLike: () => void;
  onBlock: () => void;
  onMute: () => void;
  onComment: () => void;
  onWarning: () => void;
  onReply: () => void;
}

const rootStyles = cntl`
  livechat-message
  max-w-[400px]
  w-full
  flex
`;

export const LiveChatMsg = ({
  className,
  mine,
  userName,
  name,
  userImage,
  message,
  sentAt,
  countLikes,
  isMuted,
  isReply,
  parentChat,
  onRemove,
  onEdit,
  onLike,
  onBlock,
  onMute,
  onComment,
  onWarning,
  onReply,
}: ILiveChatMsg) => {
  const [date, setDate] = useState('time');
  const RootImage = mine ? 'div' : Link;
  const router = useRouter();
  const isHost = !router.query['stream-id'];
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);

  useEffect(() => {
    const yesterday = moment().subtract(1, 'days');
    const current = moment(sentAt);

    if (current.isBefore(yesterday)) {
      setDate(current.format('llll'));
    } else {
      setDate(current.format('HH:mm'));
    }
  }, [sentAt]);

  const handleMenuClose = () => {
    setIsMenuOpen(false);
  };

  const MenuHeader: React.FC = () => {
    return (
      <div className="p-2 flex items-center">
        <img
          className={clsx(
            'h-[36px] w-[36px] min-w-[36px] object-cover rounded-full mr-8'
          )}
          title={name}
          src={userImage || '/assets/images/profile.jpg'}
          alt={userName}
        />
        <div className="min-h-[37px] py-8 px-10 text-14 flex flex-col items-start rounded-lg bg-white text-[#000000]">
          {!mine && (
            <div className="text-xs text-[#000000]/50">{`@${userName}`}</div>
          )}
          {parseHTMLMessages(message, false)}
        </div>
      </div>
    );
  };

  const handleLike = () => {
    setIsMenuOpen(false);
    onLike();
  };
  const handleComment = () => {
    setIsMenuOpen(false);
    onComment();
  };
  const handleFollow = () => {
    setIsMenuOpen(false);
    onComment();
  };
  const handleDelete = () => {
    setIsMenuOpen(false);
    onRemove();
  };
  const handleBlock = () => {
    setIsMenuOpen(false);
    onBlock();
  };
  const handleTimeOut = () => {
    setIsMenuOpen(false);
    onWarning();
  };
  const handleMute = () => {
    setIsMenuOpen(false);
    onMute();
  };
  const handleReply = () => {
    setIsMenuOpen(false);
    onReply();
  };

  return (
    <div
      className={clsx(
        rootStyles,
        mine ? 'ml-auto justify-end' : 'mr-auto',
        className
      )}
    >
      <div className="flex items-start group">
        {!mine && (
          <RootImage to={paths.user(userName)}>
            <img
              className={clsx(
                'h-[36px] w-[36px] min-w-[36px] object-cover rounded-full mr-8'
              )}
              title={name}
              src={userImage || '/assets/images/profile.jpg'}
              alt={userName}
            />
          </RootImage>
        )}

        <div className="flex flex-col">
          <div
            className={clsx(
              'group flex items-center  space-x-8',
              mine && 'justify-end'
            )}
          >
            <div
              className={clsx(
                'min-h-[37px] py-8 px-10 text-14 flex items-start',
                mine
                  ? 'ml-auto bg-primary rounded-l-xl rounded-tr-lg text-white'
                  : 'bg-gray-200 rounded-r-xl rounded-tl-lg text-blackblack'
              )}
            >
              {mine && Number(countLikes) > 0 && (
                <div className="flex items-center">
                  <ButtonIcon icon={<IconChatLikes />} />
                  {Number(countLikes) > 1 && <div>{countLikes}</div>}
                </div>
              )}
              {mine && (
                <Dropdown
                  header="Message actions"
                  trigger={
                    <button className="px-2">
                      <IconEllipsis className="w-[6px] fill-[white]" />
                    </button>
                  }
                >
                  <Button
                    category="dropdownbutton"
                    size="sm"
                    className="w-full"
                    onClick={onRemove}
                    iconBefore={<IconDeletePost />}
                  >
                    Delete message
                  </Button>
                  <Button
                    category="dropdownbutton"
                    size="sm"
                    className="w-full"
                    onClick={onEdit}
                    iconBefore={<IconEditPosts />}
                  >
                    Edit message
                  </Button>
                </Dropdown>
              )}
              <div className="max-w-[220px] break-all">
                {parentChat && (
                  <div className="bg-[#000000]/30 p-2 rounded-lg border-l-4 border-l-black">
                    {parseHTMLMessages(parentChat.msg, true)}
                    <p className="text-xs">@{parentChat.user?.username}</p>
                  </div>
                )}
                {!mine && (
                  <Link
                    to={paths.user(userName)}
                    className="text-xs text-[#000000]/50"
                  >{`@${userName}`}</Link>
                )}
                {parseHTMLMessages(message, mine)}
              </div>
              {!mine && !isReply && (
                <>
                  <Dropdown
                    header="Message actions"
                    className="hidden md:block"
                    trigger={
                      <button className="px-2">
                        <IconEllipsis className="w-[6px] fill-[#9F9F9F]" />
                      </button>
                    }
                  >
                    {!isMuted && (
                      <Button
                        category="dropdownbutton"
                        size="sm"
                        className="w-full"
                        onClick={onReply}
                        iconBefore={<IconReplyMsg />}
                      >
                        Reply message
                      </Button>
                    )}
                    <Button
                      category="dropdownbutton"
                      size="sm"
                      className="w-full"
                      onClick={onLike}
                      iconBefore={<IconChatLike />}
                    >
                      Like message
                    </Button>
                    {!isMuted && (
                      <Button
                        category="dropdownbutton"
                        size="sm"
                        className="w-full"
                        onClick={onComment}
                        iconBefore={<IconEmojiComment />}
                      >
                        Comment message
                      </Button>
                    )}
                    {!isMuted && (
                      <Button
                        category="dropdownbutton"
                        size="sm"
                        className="w-full"
                        onClick={onComment}
                        iconBefore={<IconGifComment />}
                      >
                        Comment message
                      </Button>
                    )}
                    <Button
                      category="dropdownbutton"
                      size="sm"
                      className="w-full"
                      onClick={onComment}
                      iconBefore={<IconUserFollow />}
                    >
                      Follow user
                    </Button>
                    {isHost && (
                      <Button
                        category="dropdownbutton"
                        size="sm"
                        className="w-full"
                        onClick={onRemove}
                        iconBefore={<IconDeletePost />}
                      >
                        Delete message
                      </Button>
                    )}
                    <Button
                      category="dropdownbutton"
                      size="sm"
                      className="w-full"
                      onClick={onBlock}
                      iconBefore={<IconBlockUser />}
                    >
                      Block user
                    </Button>
                    {isHost && (
                      <Button
                        category="dropdownbutton"
                        size="sm"
                        className="w-full"
                        onClick={onWarning}
                        iconBefore={<IconTimeOutUser />}
                      >
                        Timeout user
                      </Button>
                    )}
                    <Button
                      category="dropdownbutton"
                      size="sm"
                      className="w-full"
                      onClick={onMute}
                      iconBefore={<IconMuteUser />}
                    >
                      Mute user
                    </Button>
                  </Dropdown>
                  <button
                    className="block md:hidden px-2"
                    onClick={() => setIsMenuOpen(true)}
                  >
                    <IconEllipsis className="w-[6px] fill-[#9F9F9F]" />
                  </button>
                </>
              )}
              {!mine && Number(countLikes) > 0 && (
                <div className="flex items-center">
                  <ButtonIcon icon={<IconChatLikes />} />
                  {Number(countLikes) > 1 && <div>{countLikes}</div>}
                </div>
              )}
            </div>
          </div>
          {!isReply && (
            <div
              className={clsx(
                'text-10 text-white-50 w-full',
                mine && 'text-right'
              )}
            >
              {date}
            </div>
          )}
        </div>
      </div>
      <Modal
        header={<MenuHeader />}
        isOpen={isMenuOpen}
        onClose={handleMenuClose}
      >
        <div
          className={clsx(
            'border-t border-[#0098F8] dark:border-[#EBEBEB]/50 pt-5',
            'flex flex-col gap-5 w-full'
          )}
        >
          <div className="px-5 flex justify-between items-center h-full w-full">
            <ButtonIcon
              className="flex flex-col items-center"
              onClick={handleLike}
              icon={<IconChatLike />}
            >
              Like
            </ButtonIcon>
            <div className="border border-[#0098F8] dark:border-[#EBEBEB]/50 h-7" />
            <ButtonIcon
              className="flex flex-col items-center"
              onClick={handleComment}
              isDisabled={isMuted}
              icon={<IconEmojiComment />}
            >
              Comment
            </ButtonIcon>
            <div className="border border-[#0098F8] dark:border-[#EBEBEB]/50 h-7" />
            <ButtonIcon
              className="flex flex-col items-center"
              onClick={handleComment}
              isDisabled={isMuted}
              icon={<IconGifComment />}
            >
              Comment
            </ButtonIcon>
            <div className="border border-[#0098F8] dark:border-[#EBEBEB]/50 h-7" />
            <ButtonIcon
              className="flex flex-col items-center"
              onClick={handleFollow}
              icon={<IconUserFollow />}
            >
              Follow
            </ButtonIcon>
          </div>
          <div className="px-5 flex justify-between items-center h-full w-full">
            <ButtonIcon
              className="flex flex-col items-center"
              onClick={handleDelete}
              icon={<IconDeletePost />}
            >
              Delete
            </ButtonIcon>
            <div className="border border-[#0098F8] dark:border-[#EBEBEB]/50 h-7" />
            <ButtonIcon
              className="flex flex-col items-center"
              onClick={handleBlock}
              icon={<IconBlockUser />}
            >
              Block
            </ButtonIcon>
            <div className="border border-[#0098F8] dark:border-[#EBEBEB]/50 h-7" />
            <ButtonIcon
              className="flex flex-col items-center"
              onClick={handleTimeOut}
              isDisabled={!isHost}
              icon={<IconTimeOutUser />}
            >
              Timeout
            </ButtonIcon>
            <div className="border border-[#0098F8] dark:border-[#EBEBEB]/50 h-7" />
            <ButtonIcon
              className="flex flex-col items-center"
              onClick={handleMute}
              icon={<IconMuteUser />}
            >
              Mute
            </ButtonIcon>
          </div>
          <Button
            className="!rounded-lg bg-primary/0 hover:!bg-primary/0 border border-current text-current flex gap-2 items-center"
            type="button"
            isDisabled={!isMuted}
            onClick={handleReply}
          >
            Reply
            <IconReplyMsg className="w-16 block md:hidden fill-current" />
          </Button>
          <Button
            className="!rounded-lg bg-primary text-white flex gap-2"
            type="button"
            onClick={handleMenuClose}
          >
            Cancel
          </Button>
        </div>
      </Modal>
    </div>
  );
};
