import { useInfiniteQuery, useMutation, useQuery } from 'react-query';
import { toast } from 'react-toastify';

import API from '@/service/api';
import { updateCurrentTimestamp } from '@/utils/helpers/timestamp';

export const useNotifications = () => {
  return useInfiniteQuery(
    ['notifications'],
    ({ pageParam = 1 }) =>
      API.get(`/notify/v1/list?pg=${pageParam}`).then((response) => {
        return {
          nextCursor: pageParam + 1,
          data: response.data.notifications,
        };
      }),
    {
      onSuccess: () => {
        updateCurrentTimestamp();
      },
      getNextPageParam: (nextPage) =>
        nextPage.data.length > 0 && nextPage.data.length === 20
          ? nextPage.nextCursor
          : false,
    }
  );
};

export const useNotificationsSettings = () => {
  const query = useQuery(['notifications-settings'], () =>
    API.get('/notify/v1/config').then((res: any) => res.data.config)
  );

  return query;
};

export const useNotificationsActions = () => {
  const save = useMutation(async (values: any) => {
    return API.post(`/notify/v1/config`, values);
  });

  const markAllRead = useMutation(async () => {
    API.post('/notify/v1/markallread')
      .then((res) => {
        toast(res.data.message, { type: 'info' });
        return res.data;
      })
      .catch(() => {
        toast('failed', { type: 'info' });
      });
  });

  return { save, markAllRead };
};
