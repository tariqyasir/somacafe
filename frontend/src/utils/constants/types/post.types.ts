import { UserTypes } from './user.types';

export type PostTypes = {
  id: string;
  user_id: string;
  parent_post_id?: string | null;
  postType: 'share' | 'quote' | 'comment' | 'post' | 'stream' | string;
  contentType: string;
  canReply: boolean;
  status: number;
  post: string;
  privacy: number;
  hash?: string;
  created_at: string;
  updated_at: string;
  count_comment: string;
  count_likes: string;
  count_quote: string;
  count_share: string;
  links_meta: string;
  expired: string;
  mentions?: string | null;
  gallery?: string | null;
  gif: string;
  user: UserTypes;
  mine: boolean;
  quoted_post?: PostQuote;
  poll?: null | PollTypes;
  isLiked?: boolean;
  isReposted?: boolean;
  repostedId?: string;
};

export type PollTypes = {
  isExpired: boolean;
  isVoted: boolean;
  expireAt: string;
  options: PollOptions[];
};

export type PollOptions = {
  option: string;
  votes: number;
  id: number;
};

export type PostQuote = {
  id: string;
  user_id: string;
  parent_post_id?: string | null;
  postType: 'share' | 'quote' | 'comment' | 'post';
  contentType: string;
  canReply: boolean;
  status: number;
  post: string;
  privacy: number;
  hash?: string;
  created_at: string;
  updated_at: string;
  count_comment: number;
  count_likes: string;
  count_quote: string;
  count_share: string;
  links_meta: string;
  expired: string;
  mentions?: string | null;
  gallery?: string | null;
  gif: string;
  user: UserTypes;
  mine: boolean;
  poll?: null | PollTypes;
  isLiked?: boolean;
  isReposted?: boolean;
  repostedId?: string;
};
