export type RoomMetaTypes = {
  title: string;
  user?: User;
  users?: User[];
  id?: string;
  isGroup?: boolean;
};

export type User = {
  username: string;
  displayName: string;
  created_at: string;
  ava_src: string;
  followers_count: number;
  following_count: number;
  userId: string;
};
