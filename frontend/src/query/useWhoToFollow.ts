import { useRouter } from 'next/router';
import { useInfiniteQuery, useMutation, useQueryClient } from 'react-query';
import { toast } from 'react-toastify';

import API from '@/service/api';

import { useSession } from './useSession';

export const useFollowing = () => {
  const { data } = useSession();
  const { query } = useRouter();

  const h = query?.user_slug || data?.user?.username;

  return useInfiniteQuery(
    ['following', h],
    ({ pageParam = 1 }) =>
      API.get(`/follow/v2/following?u=${h}&pg=${pageParam}`).then(
        (response) => {
          return {
            nextCursor: pageParam + 1,
            data: response.data.result,
          };
        }
      ),
    {
      enabled: !!data,

      getNextPageParam: (nextPage) =>
        nextPage.data.length > 0 && nextPage.data.length === 20
          ? nextPage.nextCursor
          : false,
    }
  );
};

export const useFollowers = () => {
  const { data } = useSession();
  const { query } = useRouter();

  const h = query?.user_slug || data?.user?.username;

  return useInfiniteQuery(
    ['followers', h],
    ({ pageParam = 1 }) =>
      API.get(`/follow/v2/followers?u=${h}&pg=${pageParam}`).then(
        (response) => {
          return {
            nextCursor: pageParam + 1,
            data: response.data.result,
          };
        }
      ),
    {
      enabled: !!data,

      getNextPageParam: (nextPage) =>
        nextPage.data.length > 0 && nextPage.data.length === 20
          ? nextPage.nextCursor
          : false,
    }
  );
};

export const useWhoToFollow = () => {
  const { data } = useSession();

  return useInfiniteQuery(
    ['who-to-follow'],
    ({ pageParam = 1 }) =>
      API.get(`/user/v2/follow/who?pg=${pageParam}`).then((response) => {
        return {
          nextCursor: pageParam + 1,
          data: response.data.message,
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

export const useFollowActions = () => {
  const client = useQueryClient();

  const follow = useMutation(
    async (userHash: string | undefined) => {
      return API.post(`/follow/v2/toggle`, { userHash }).then((response) => {
        return {
          result: response.data.result.isFollowed,
          message: response.data.result.isFollowed ? 'Followed' : 'Unfollowed',
        };
      });
    },
    {
      onSuccess: (response) => {
        toast(response.message, { type: 'info' });

        client.invalidateQueries({
          predicate: (q: any) => {
            return q.queryKey[0].includes('posts');
          },
        });

        client.invalidateQueries('user');
      },
    }
  );

  return { follow };
};
