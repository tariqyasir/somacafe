import { useInfiniteQuery } from 'react-query';

import { useSession } from '@/query/useSession';
import API from '@/service/api';

export const useTrends = () => {
  const { data } = useSession();

  return useInfiniteQuery(
    ['trends'],
    ({ pageParam = 1 }) =>
      API.get(`/post/v2/trends?pg=${pageParam}`).then((response) => {
        return {
          nextCursor: pageParam + 1,
          data: response.data.result,
        };
      }),
    {
      enabled: !!data,
      getNextPageParam: (nextPage) =>
        nextPage.data.length > 0 && nextPage.data.length === 20
          ? nextPage.nextCursor
          : false,
    }
  );
};
