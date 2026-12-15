import { MessageTypes } from './message.types';

export interface InfinityMessagesTypes {
  pages: PageTypes[];
}

export interface PageTypes {
  prevCursor: string;
  data: MessageTypes[];
}
