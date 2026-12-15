import { useState, useEffect } from 'react';

import classNames from 'classnames';
import cntl from 'cntl';
import moment from 'moment';
import { useRouter } from 'next/router';
import { toast } from 'react-toastify';

import IconReply from '@/assets/icons/comment.svg';
import IconEllipsis from '@/assets/icons/ellipsis.svg';
import IconQuote from '@/assets/icons/posts.svg';
import IconRepost from '@/assets/icons/repost.svg';
import IconShare from '@/assets/icons/share.svg';
import { Button } from '@/components/atoms/buttons/Button';
import { ButtonIcon } from '@/components/atoms/buttons/ButtonIcon';
import { ButtonLike } from '@/components/atoms/buttons/ButtonLike';
import { ButtonViewReplies } from '@/components/atoms/buttons/ButtonViewReplies';
import { Link } from '@/components/atoms/common/Link';
import { BlockUser } from '@/components/molecules/blocks/BlockUser';
import { ViewerCount } from '@/components/molecules/streaming/ViewerCount';
import { BlockPostDetailSummaryQuery } from '@/components/organisms/blocks/BlockPostDetailSummary';
import { FormEditorQuery } from '@/components/organisms/forms/FormEditor';
import { usePostActions } from '@/query/usePosts';
import { useProfile } from '@/query/useProfile';
import { useUserActions } from '@/query/useUser';
import { useFollowActions } from '@/query/useWhoToFollow';
import streamApi from '@/service/stream';
import paths from '@/utils/constants/paths.constants';
import { PostTypes } from '@/utils/constants/types/post.types';
import { extractLiveStreamIdFromPost } from '@/utils/helpers/extractLiveStreamIdFromPost';
import { stopPrevent } from '@/utils/helpers/preventClick';

import style from './BlockPost.module.css';
import { PostActions } from '../../actions/PostActions';
import { RePostActions } from '../../actions/RePostActions';
import { ShareActions } from '../../actions/ShareActions';
import { Dropdown } from '../../common/Dropdown';
import { useModal, Modal } from '../../common/Modal';
import { FormReport } from '../../forms/FormReport';
import { PostContent } from '../../posts/PostContent';
import { EditPostModalVideo } from '../../posts/PostModalVideo';
import { PostPoll } from '../../posts/PostPoll';
import { QuotedPost } from '../../posts/QuotedPost';

export type BlockPostProps = {
  className?: string;
  onLike?: (postId: string) => void;
  onFollow?: (userId: string) => void;
  onBlock?: (userId: string) => void;
  onMute?: (userId: string) => void;
  onDelete?: (postId: string) => void;
  onReport?: (values: any) => void;
  onRepost?: (postId: string) => void;
  onVote?: (values: any) => void;
  data: PostTypes;
  isDetail?: boolean;
};

const rootStyles = cntl`
  block-post
  block
  relative
  bg-white
  dark:bg-dark
  p-[12px]
  pb-0
  lg:px-[24px]
  lg:pt-[12px]
  lg:rounded-xl
  space-y-16
  max-w-full
  transition-colors
  break-words
  overflow-hidden
`;

export const BlockPost = ({
  className,
  onLike,
  onFollow,
  onMute,
  onBlock,
  onDelete,
  onReport,
  onRepost,
  onVote,
  data,
  isDetail,
}: BlockPostProps) => {
  const { push } = useRouter();

  const [x, setX] = useState();

  const {
    isOpen: isOpenReport,
    closeModal: closeModalReport,
    openModal: openModalReport,
  } = useModal(false);
  const {
    isOpen: isOpenReply,
    closeModal: closeModalReply,
    openModal: openModalReply,
  } = useModal(false);
  const {
    isOpen: isOpenDelete,
    closeModal: closeModalDelete,
    openModal: openModalDelete,
  } = useModal(false);
  const {
    isOpen: isOpenVideoEdit,
    closeModal: closeModalVideoEdit,
    openModal: openModalVideoEdit,
  } = useModal(false);

  const [actionType, setActionType] = useState('comment');
  const [viewersCount, setViewersCount] = useState(0);
  const profileData = useProfile(true);

  useEffect(() => {
    const isStream = data?.postType === 'stream';
    let intervalId: NodeJS.Timer | null = null;

    const fetchViewersCount = async () => {
      const streamIdToUse: string = extractLiveStreamIdFromPost(data);
      const count = await streamApi.getLiveStreamViewersCount(streamIdToUse);

      setTimeout(() => {
        setViewersCount(count);
      }, 0);
    };

    if (isStream) {
      fetchViewersCount();
      intervalId = setInterval(fetchViewersCount, 5000);
    }

    return () => {
      if (intervalId) {
        clearInterval(intervalId);
        setViewersCount(0);
        intervalId = null;
      }
    };
  }, [data]);

  const isShare = data?.postType === 'share';
  const isComment = data?.postType === 'comment';
  const isQuote = data?.postType === 'quote';
  const isStream = data?.postType === 'stream';

  const postData = isShare && data.quoted_post ? data.quoted_post : data;
  const isReplyButton = !isDetail && postData?.count_comment !== 0;

  if (!data) return null;
  if (data.postType === 'share' && !data.quoted_post) return null;

  const handleViewStreamClick = (event: any) => {
    stopPrevent(event);
    push({
      pathname: '/streaming/start-streaming',
      query: {
        'stream-id': extractLiveStreamIdFromPost(data),
      },
    });
  };

  function handleVote(id: number) {
    if (onVote)
      onVote({
        postId: postData.id,
        voteId: id,
      });
  }

  const getStreamTitle = () => {
    if (postData.links_meta) {
      const linksMeta = JSON.parse(postData.links_meta);
      if (linksMeta[0]?.title) return linksMeta[0].title;
    }
    if (postData.user.user_id === profileData.data.id) return 'I am live now';
    return `@${postData.user.username} is live now`;
  };

  function getHeaderTitle() {
    if (actionType === 'comment') {
      return 'Comment';
    }

    if (actionType === 'quote') {
      return 'Quote';
    }

    if (actionType === 'update') {
      return 'Edit';
    }

    return '';
  }

  return (
    <div
      onDrag={stopPrevent}
      onMouseDown={(e: any) => {
        setX(e.clientX);
      }}
      onClick={(e: any) => {
        if (e.clientX === x && !isDetail) {
          push(paths.post(postData?.user?.username, postData?.id));
        }
      }}
      className={classNames(
        style['block-post'],
        rootStyles,
        {
          'pb-[40px]': isReplyButton,
        },
        isDetail ? '' : 'lg:hover:bg-primary/5 cursor-pointer',
        className
      )}
    >
      <div className="flex justify-between items-center space-x-8">
        <div>
          {(isShare || isQuote) && (
            <Link
              to={data.mine ? paths.profile : paths.user(data?.user?.username)}
              isLinkStyle
              className="flex space-x-[8px] items-center text-dark-50 dark:text-white-50 text-[12px] mb-[8px]"
            >
              {isShare ? (
                <IconRepost className="fill-current w-[12px] h-[12px]" />
              ) : (
                <IconQuote className="fill-current w-[12px] h-[12px]" />
              )}

              <div>
                {data.mine ? 'You' : `${data.user?.displayName}`}
                {isQuote ? ' quoted' : ' reposted'}
              </div>
            </Link>
          )}
          {isComment && data.quoted_post && (
            <Link
              to={data.mine ? paths.profile : paths.user(data?.user?.username)}
              isLinkStyle
              className="flex space-x-[8px] items-center text-dark-50 dark:text-white-50 text-[12px] mb-[8px]"
            >
              <IconReply className="fill-current w-[12px] h-[12px]" />
              <div>
                {data.mine ? 'You' : `${data.user?.displayName}`} commented
              </div>
            </Link>
          )}

          <BlockUser
            mine={postData.mine}
            id={postData.user?.username}
            name={postData.user?.username}
            username={postData.user?.displayName}
            image={postData.user?.ava_src}
          />
        </div>
        <div className="flex items-center space-x-8">
          <span className="hidden md:block">
            {moment(postData.created_at).format('MMMM D, YYYY, hh:mm:ss A')}
          </span>
          <span className="md:hidden">
            {moment(postData.created_at).fromNow(true)}
          </span>
          <Dropdown
            header="Post actions"
            trigger={<ButtonIcon icon={<IconEllipsis />} />}
          >
            <PostActions
              mine={postData.mine}
              postId={postData.id || postData.hash || ''}
              isFollowed={postData.user?.isFollowed}
              isBlocked={postData.user?.isBlocked}
              isMuted={postData.user?.isMuted}
              userId={postData.user?.id}
              onMute={onMute}
              onBlock={onBlock}
              nickname={postData.user?.username}
              onFollow={onFollow}
              onDelete={() => {
                if (data.isReposted && data.postType === 'share') {
                  if (onDelete) {
                    onDelete(data.id);
                  }
                } else {
                  openModalDelete();
                }
              }}
              onEdit={() => {
                if (postData.gallery) {
                  const gallery = JSON.parse(postData?.gallery);
                  if (gallery[0] && gallery[0].type.indexOf('image/') === -1) {
                    openModalVideoEdit();
                    return;
                  }
                }
                openModalReply();
                setActionType('update');
              }}
              onReport={openModalReport}
              postType={postData.postType}
            />
          </Dropdown>
        </div>
      </div>

      {isStream && (
        <div className="flex justify-between items-center">
          <p>{getStreamTitle()}</p>
          <ViewerCount viewersCount={viewersCount} />
        </div>
      )}
      <PostContent
        gif={postData.gif}
        post={postData.post}
        gallery={postData.gallery}
        meta={postData.links_meta}
        id={postData.id}
      />
      {isStream && <Button onClick={handleViewStreamClick}>View Stream</Button>}

      {data.postType === 'share' && !data.quoted_post && (
        <div className="p-[16px] border border-white bg-gray-100 dark:border-dark dark:bg-dark-lighten rounded-xl">
          Post was deleted
        </div>
      )}
      {postData.poll && (
        <PostPoll
          isExpired={postData.poll.isExpired}
          isVoted={postData.poll.isVoted}
          expireAt={postData.poll.expireAt}
          options={postData.poll.options}
          onVote={handleVote}
        />
      )}
      {(isQuote || isComment) && (
        <QuotedPost onVote={handleVote} data={data.quoted_post} />
      )}

      {isDetail && (
        <BlockPostDetailSummaryQuery
          countLikes={postData.count_likes}
          countQuotes={postData.count_quote}
          countReposts={postData.count_share}
          username={postData.user?.username}
          postId={postData.id}
          className="lg:mt-[16px]"
        />
      )}

      <div className="flex items-center">
        <div className="w-1/4 flex justify-center">
          <ButtonIcon
            isDisabled={!postData.canReply}
            isBigClickableBox
            onClick={() => {
              openModalReply();
              setActionType('comment');
            }}
            count={postData.count_comment}
            icon={<IconReply />}
          />
        </div>
        <div className="w-1/4 flex justify-center">
          <Dropdown
            className="w-full"
            header="Repost actions"
            trigger={
              <ButtonIcon
                isBigClickableBox
                color={postData.isReposted ? '#00ba7c' : undefined}
                count={postData.count_share + postData.count_quote}
                icon={<IconRepost />}
              />
            }
          >
            <RePostActions
              onQuote={() => {
                openModalReply();
                setActionType('quote');
              }}
              isReposted={postData.isReposted}
              onUndoRepost={() => {
                if (onDelete) {
                  onDelete(data.repostedId || data.id);
                }
              }}
              onRepost={() => {
                if (onRepost) {
                  onRepost(postData.id || postData.hash || '');
                  setActionType('share');
                }
              }}
            />
          </Dropdown>
        </div>

        <div className="w-1/4 flex justify-center">
          <ButtonLike
            isLiked={postData.isLiked}
            onClick={() => {
              if (onLike) onLike(postData.id || postData.hash || '');
            }}
            count={postData.count_likes}
          />
        </div>
        <div className="w-1/4 flex justify-center">
          <Dropdown
            className="w-full"
            header="Share actions"
            trigger={<ButtonIcon isBigClickableBox icon={<IconShare />} />}
          >
            <ShareActions
              username={postData.user?.username}
              postId={postData.id || postData.hash || ''}
            />
          </Dropdown>
        </div>
      </div>
      {isReplyButton && (
        <ButtonViewReplies
          className="absolute bottom-0 left-0 w-full z-1"
          count={postData?.count_comment}
          to={`${paths.post(
            postData?.user?.username,
            postData?.id
          )}?view=replies`}
        >
          Full thread
        </ButtonViewReplies>
      )}
      <Modal
        maxWidth={500}
        header="Report post"
        isOpen={isOpenReport}
        onClose={closeModalReport}
      >
        <FormReport
          postId={data.id || data.hash || ''}
          onSubmit={async (values) => {
            if (onReport) {
              await onReport(values);
            }

            closeModalReport();
          }}
        />
      </Modal>
      <Modal
        maxWidth={600}
        header={getHeaderTitle()}
        isOpen={isOpenReply}
        onClose={closeModalReply}
      >
        {actionType === 'update' ? (
          <FormEditorQuery
            onSuccess={closeModalReply}
            id="modal-update-editor"
            isEdit
            initialValues={{
              parentPostHash: postData.id || postData.hash,
              type: postData.postType,
              content: postData.post,
              attachments: postData.gallery ? JSON.parse(postData.gallery) : [],
              privacy: postData.privacy,
              gif: postData.gif,
              poll: postData.poll
                ? {
                    options: postData.poll.options.map((item) => item.option),
                    expireAt: postData.poll.expireAt,
                  }
                : null,
            }}
          />
        ) : (
          <FormEditorQuery
            id="modal-editor"
            onSuccess={closeModalReply}
            initialValues={{
              parentPostHash: postData.id || postData.hash,
              type: actionType,
            }}
          />
        )}
      </Modal>
      <Modal
        maxWidth={500}
        header="Are you sure?"
        isOpen={isOpenDelete}
        onClose={closeModalDelete}
      >
        <Button
          onClick={async () => {
            if (onDelete) {
              await onDelete(postData.id);
            }
            closeModalDelete();
          }}
        >
          Delete
        </Button>
      </Modal>
      <EditPostModalVideo
        isModalOpen={isOpenVideoEdit}
        onClose={closeModalVideoEdit}
        originData={postData}
      />
    </div>
  );
};

export const BlockPostQuery = (props: BlockPostProps) => {
  const { like, deletePost, createPost, vote } = usePostActions();
  const { follow } = useFollowActions();
  const { report } = useUserActions();
  const { mute, block } = useUserActions();

  return (
    <BlockPost
      {...props}
      onLike={like.mutateAsync}
      onReport={async (id: string) => {
        await report.mutateAsync(id);
        toast(`We have received your report on @${props.data.user.username}`, {
          type: 'success',
          autoClose: 3000,
        });
      }}
      onFollow={follow.mutateAsync}
      onMute={mute.mutateAsync}
      onBlock={block.mutateAsync}
      onDelete={deletePost.mutateAsync}
      onVote={vote.mutateAsync}
      onRepost={(id) => {
        return createPost.mutateAsync({
          parentPostHash: id,
          type: 'share',
        });
      }}
    />
  );
};
