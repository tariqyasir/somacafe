import { ReactNode } from 'react';

import classNames from 'classnames';
import cntl from 'cntl';

import IconReport from '@/assets/icons/black-flag.svg';
import IconBlockU from '@/assets/icons/block-user.svg';
import IconDeletePost from '@/assets/icons/delete.svg';
import IconEditPosts from '@/assets/icons/posts.svg';
import IconFollow from '@/assets/icons/profile.svg';
import IconMute from '@/assets/icons/volume-mute.svg';
import { Button } from '@/components/atoms/buttons/Button';

export type PostActionsProps = {
  className?: string;
  children?: string | ReactNode;
  onDelete?: (postId: string) => void;
  onEdit?: (postId: string) => void;
  onFollow?: (userId: string) => void;
  onMute?: (userId: string) => void;
  onBlock?: (userId: string) => void;
  onReport?: (postId: string) => void;
  mine: boolean;
  isFollowed: boolean;
  isBlocked?: boolean;
  isMuted?: boolean;
  nickname: string;
  userId: string;
  postId: string;
  postType: 'share' | 'quote' | 'comment' | 'post' | 'poll' | string;
};

const rootStyles = cntl`
  post-actions
`;

export const PostActions = ({
  className,
  userId,
  postId,
  onDelete,
  onEdit,
  onFollow,
  onMute,
  onBlock,
  onReport,
  mine,
  isFollowed,
  isMuted,
  isBlocked,
  nickname,
  postType,
}: PostActionsProps) => {
  return (
    <div className={classNames(rootStyles, className)}>
      {mine ? (
        <>
          <Button
            category="dropdownbutton"
            size="sm"
            className="w-full"
            onClick={() => {
              if (onDelete) {
                onDelete(postId);
              }
            }}
            iconBefore={<IconDeletePost />}
          >
            Delete Post
          </Button>
          {postType !== 'share' && postType !== 'poll' && (
            <Button
              category="dropdownbutton"
              size="sm"
              className="w-full"
              onClick={() => {
                if (onEdit) {
                  onEdit(postId);
                }
              }}
              iconBefore={<IconEditPosts />}
            >
              Edit Post
            </Button>
          )}
        </>
      ) : (
        <>
          <Button
            category="dropdownbutton"
            size="sm"
            className="w-full"
            onClick={() => {
              if (onFollow) {
                onFollow(userId);
              }
            }}
            iconBefore={<IconFollow />}
          >
            <div>
              {isFollowed ? 'Unfollow' : 'Follow'}{' '}
              <span className="opacity-50 text-10">@{nickname}</span>
            </div>
          </Button>
          <Button
            category="dropdownbutton"
            size="sm"
            className="w-full"
            onClick={() => {
              if (onMute) {
                onMute(userId);
              }
            }}
            iconBefore={<IconMute />}
          >
            <div>
              {isMuted ? 'Unmute' : 'Mute'}{' '}
              <span className="opacity-50 text-10">@{nickname}</span>
            </div>
          </Button>
          <Button
            category="dropdownbutton"
            size="sm"
            className="w-full"
            onClick={() => {
              if (onBlock) {
                onBlock(userId);
              }
            }}
            iconBefore={<IconBlockU />}
          >
            <div>
              {isBlocked ? 'Unblock' : 'Block'}{' '}
              <span className="opacity-50 text-10">@{nickname}</span>
            </div>
          </Button>

          <Button
            category="dropdownbutton"
            size="sm"
            className="w-full"
            onClick={() => {
              if (onReport) {
                onReport(postId);
              }
            }}
            iconBefore={<IconReport />}
          >
            Report
          </Button>
        </>
      )}
    </div>
  );
};
