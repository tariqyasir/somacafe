export interface IBlockedInfinitePages {
  pages: IBlockedInfinitePage[];
}

interface IBlockedInfinitePage {
  nextCursor: number;
  data: IBlockedData[];
}

interface IBlockedData {
  username: string;
  displayName: string;
  bio: string;
  isActive: number;
  created_at: string;
  ava_src: string;
  followers_count: number;
  following_count: number;
  profile_background_url: string;
  birthday: string | null;
}
