import { UserTypes } from './user.types';

export interface InfinityUsersTypes {
  pages: PageTypes[];
}

export interface PageTypes {
  nextCursor: string;
  data: UserTypes[];
}
