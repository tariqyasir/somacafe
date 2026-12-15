import { PostTypes } from './post.types';

export interface InfinityPostsTypes {
  pages: PageTypes[];
}

export interface PageTypes {
  nextCursor: string;
  data: PostTypes[];
}
