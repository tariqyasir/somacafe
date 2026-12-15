import { useRouter } from 'next/router';
import { useMutation, useQuery, useQueryClient } from 'react-query';

import API from '@/service/api';

import { useSession } from './useSession';

export const useProfile = (mine?: boolean) => {
  const { data } = useSession();
  const { query: routerQuery } = useRouter();
  const userId = mine
    ? data?.user?.username
    : routerQuery.user_slug || data?.user?.username;

  const query = useQuery(
    ['user', userId],
    () => API.get(`/user/v2/u/${userId}`).then((res: any) => res.data.user),
    {
      enabled: !!data,
    }
  );

  return query;
};

export const useProfileActions = () => {
  const client = useQueryClient();

  const edit = useMutation(
    async (values: any) => {
      return API.post(`/user/v2/profile/update`, values);
    },
    {
      onSuccess: () => {
        client.invalidateQueries('user');
        client.invalidateQueries({
          predicate: (q: any) => {
            return q.queryKey[0].includes('posts');
          },
        });
      },
    }
  );

  return { edit };
};
