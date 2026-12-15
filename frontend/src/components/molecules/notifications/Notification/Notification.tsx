import { ReactNode } from 'react';

import classNames from 'classnames';
import cntl from 'cntl';

import IconLikes from '@/assets/icons/likes.svg';
import IconMessage from '@/assets/icons/message.svg';
import IconMention from '@/assets/icons/privacy-mentioned.svg';
import IconProfile from '@/assets/icons/profile.svg';
import IconReply from '@/assets/icons/reply.svg';
import IconRepost from '@/assets/icons/repost.svg';
import { Link } from '@/components/atoms/common/Link';
import { parseHTML } from '@/utils/helpers/parseHTML.helpers';

export type NotificationProps = {
  className?: string;
  children?: string | ReactNode;
  type:
    | 'MENTTION'
    | 'SHARE'
    | 'LIKE'
    | 'REPLY'
    | 'FOLLOW'
    | 'MESSAGE'
    | 'QUOTE';
  url: string;
  text: string;
  image: string;
  name: string;
};

const rootStyles = cntl`
  notification
`;

export const Notification = ({
  className,
  image,
  name,
  text,
  url,
  type,
}: NotificationProps) => {
  let Icon = null;
  let iconColor = null;
  let extraText = '';

  if (type === 'MENTTION') {
    Icon = IconMention;
    iconColor = 'fill-primary';
    extraText = 'mentioned you';
  }
  if (type === 'LIKE') {
    Icon = IconLikes;
    iconColor = 'fill-rose';
    extraText = 'liked your post';
  }
  if (type === 'MESSAGE') {
    Icon = IconMessage;
    iconColor = 'fill-primary';
    extraText = 'messaged you';
  }
  if (type === 'REPLY') {
    Icon = IconReply;
    iconColor = 'fill-primary';
    extraText = 'replied to your post';
  }
  if (type === 'SHARE') {
    Icon = IconRepost;
    iconColor = 'fill-[#00ba7c]';
    extraText = 'shared your post';
  }
  if (type === 'QUOTE') {
    Icon = IconRepost;
    iconColor = 'fill-[#00ba7c]';
    extraText = 'quoted your post';
  }
  if (type === 'FOLLOW') {
    Icon = IconProfile;
    iconColor = 'fill-primary';
    extraText = 'followed you';
  }

  return (
    <Link
      to={url || '/'}
      className={classNames(
        rootStyles,
        'flex space-x-[16px] items-center p-[16px] transition hover:bg-dark/5 dark:hover:bg-white/5',
        {
          'pointer-events-none': !url,
        },
        className
      )}
    >
      {Icon && <Icon className={classNames(iconColor, 'w-[20px] h-[20px]')} />}
      <div className="flex space-x-[16px] items-center w-full">
        <img
          alt="User Image"
          src={image || '/assets/images/profile.jpg'}
          className="h-32 w-32 object-cover rounded-full"
        />
        <div className="flex items-center justify-between w-full">
          <div className="space-y-[4px]">
            <div className="text-[12px]">
              <b className="text-primary">@{name}</b> <span>{extraText}</span>
            </div>

            <div>{parseHTML(text)}</div>
          </div>
          {!url && <div className="text-[10px] text-red">Removed</div>}
        </div>
      </div>
    </Link>
  );
};
