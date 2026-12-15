import { useRouter } from 'next/router';
import { useInfiniteQuery } from 'react-query';

import API from '@/service/api';

export const useSearch = () => {
  const { query, pathname } = useRouter();
  const { q } = query;
  const type = pathname?.split('/')[2];

  const rq = useInfiniteQuery(
    [
      `${type === 'latest' || type === 'images' ? 'posts-' : ''}search`,
      q,
      type,
    ],
    ({ pageParam = 1 }) =>
      API.get(
        `/search/v2/${type}?q=${encodeURIComponent(
          q as string
        )}&pg=${pageParam}`
      ).then((response) => {
        return {
          nextCursor: pageParam + 1,
          data: response.data.posts || response.data.people,
        };
      }),
    {
      enabled: !!q && !!type,
      getNextPageParam: (nextPage) =>
        nextPage.data.length > 0 && nextPage.data.length === 20
          ? nextPage.nextCursor
          : false,
    }
  );

  return rq;
};
