import { useState } from 'react';

import classNames from 'classnames';

import IconLikes from '@/assets/icons/likes.svg';
import IconQuotedPosts from '@/assets/icons/posts.svg';
import IconRepost from '@/assets/icons/repost.svg';
import { Button } from '@/components/atoms/buttons/Button';
import { BlockUserQuery } from '@/components/molecules/blocks/BlockUser';
import { Modal, useModal } from '@/components/molecules/common/Modal';
import { usePostLikes, usePostShares } from '@/query/usePosts';
import paths from '@/utils/constants/paths.constants';
import { UserTypes } from '@/utils/constants/types/user.types';
import { pluralize } from '@/utils/helpers/pluralize';

export type BlockPostDetailSummaryProps = {
  className?: string;
  data: UserTypes[];
  countLikes: string;
  countReposts: string;
  countQuotes: string;
  onChangeType: (value: string) => void;
  username: string;
  postId: string;
};

export const BlockPostDetailSummary = ({
  className,
  data,
  countLikes,
  countReposts,
  countQuotes,
  onChangeType,
  username,
  postId,
}: BlockPostDetailSummaryProps) => {
  const { isOpen, closeModal, openModal } = useModal();
  const [actionType, setActionType] = useState('');

  function handleOpenModal(type: string) {
    setActionType(type);
    onChangeType(type);
    openModal();
  }

  function getHeader() {
    if (actionType === 'like') {
      return 'Liked by:';
    }

    if (actionType === 'repost') {
      return 'Reposted by:';
    }

    return null;
  }

  return (
    <div className={classNames(className)}>
      <div className="flex space-x-[8px]">
        <Button
          size="xs"
          isDisabled={!parseInt(countReposts, 10)}
          onClick={() => handleOpenModal('repost')}
          iconBefore={<IconRepost />}
        >
          {countReposts} {pluralize(countReposts, 'repost')}
        </Button>
        <Button
          size="xs"
          isDisabled={!parseInt(countQuotes, 10)}
          to={paths.postQuotes(username, postId)}
          iconBefore={<IconQuotedPosts />}
        >
          {countQuotes} {pluralize(countQuotes, 'quote')}
        </Button>
        <Button
          size="xs"
          isDisabled={!parseInt(countLikes, 10)}
          onClick={() => handleOpenModal('like')}
          iconBefore={<IconLikes />}
        >
          {countLikes} {pluralize(countLikes, 'like')}
        </Button>
      </div>
      <Modal onClose={closeModal} header={getHeader()} isOpen={isOpen}>
        <div className="space-y-[8px]">
          {data?.map((item) => (
            <BlockUserQuery
              key={item.id}
              image={item.ava_src}
              name={item.username}
              id={item.hash}
              username={item.displayName}
              isFollowing={item.isFollowed}
              isFollow={!item.mine}
              mine={item.mine}
            />
          ))}
        </div>
      </Modal>
    </div>
  );
};

type BlockPostDetailSummaryQueryProps = {
  className?: string;
  countLikes: string;
  countReposts: string;
  countQuotes: string;
  username: string;
  postId: string;
};

export const BlockPostDetailSummaryQuery = ({
  countLikes,
  countReposts,
  countQuotes,
  className,
  username,
  postId,
}: BlockPostDetailSummaryQueryProps) => {
  const [currentType, setCurrentType] = useState('');

  const { data: dataLikes, refetch: refetchLikes } = usePostLikes(
    currentType === 'like'
  );
  const { data: dataReposts, refetch: refetchReposts } = usePostShares(
    currentType === 'repost'
  );

  return (
    <BlockPostDetailSummary
      className={className}
      username={username}
      postId={postId}
      countLikes={countLikes}
      countReposts={countReposts}
      countQuotes={countQuotes}
      data={currentType === 'like' ? dataLikes : dataReposts}
      onChangeType={(type) => {
        if (currentType === 'like' && dataLikes) {
          refetchLikes();
        }
        if (currentType === 'repost' && dataLikes) {
          refetchReposts();
        }
        setCurrentType(type);
      }}
    />
  );
};
