import { useInfiniteQuery, useMutation } from 'react-query';
import { toast } from 'react-toastify';

import api from '@/service/api';

export const useBlockedUsers = (options?: any) => {
  return useInfiniteQuery(
    ['blocked-users'],
    ({ pageParam = 1 }) =>
      api.get(`/user/v2/block/list?pg=${pageParam}`).then((response) => {
        return {
          nextCursor: pageParam + 1,
          data: response.data.result,
        };
      }),
    {
      ...options,
      getNextPageParam: (nextPage) =>
        nextPage.data.length > 0 && nextPage.data.length === 20
          ? nextPage.nextCursor
          : false,
    }
  );
};

export const useBlockToggle = () => {
  return useMutation(
    (username: string) =>
      api.get(`/user/v2/block/toggle?u=${username}`).then((res) => res.data),
    {
      onSuccess: (data) => {
        if (data.message === 'Unable to block user.') {
          toast(data.message, { type: 'error' });
        } else {
          toast(data.message, { type: 'success' });
        }
      },
    }
  );
};
