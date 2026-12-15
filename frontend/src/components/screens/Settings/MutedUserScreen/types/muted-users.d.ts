export interface IMutedInfinitePages {
  pages: IMutedInfinitePage[];
}

interface IMutedInfinitePage {
  nextCursor: number;
  data: IMutedData[];
}

interface IMutedData {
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
