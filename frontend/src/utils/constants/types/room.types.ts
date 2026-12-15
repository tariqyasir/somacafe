export type RoomTypes = {
  image: string;
  topic: string;
  updatedAt: number;
  lastMessage: string;
  topicUsername: string;
  id: string;
  isPublic?: boolean;
  hidden?: boolean;
  unread?: boolean;
  unreadCount?: number;
};

export type RoomsTypes = {
  data: RoomTypes[];
  currentRoom?: RoomTypes;
};
