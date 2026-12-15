import { useRouter } from 'next/router';
import { useInfiniteQuery, useMutation, useQueryClient } from 'react-query';
import { toast } from 'react-toastify';

import API from '@/service/api';
import config from '@/utils/constants/config.constants';

import { useSession } from './useSession';

export const useLikes = () => {
  const { data } = useSession();
  const { query } = useRouter();
  const h = query?.user_slug || data?.user?.username;

  return useInfiniteQuery(
    ['posts-likes', h],
    ({ pageParam = 1 }) =>
      API.get(`/post/v2/fetch/my/likes?u=${h}&pg=${pageParam}`).then(
        (response) => {
          return {
            nextCursor: pageParam + 1,
            data: response.data.message,
          };
        }
      ),
    {
      getNextPageParam: (nextPage) =>
        nextPage.data.length > 0 && nextPage.data.length === 20
          ? nextPage.nextCursor
          : false,
    }
  );
};

export const useReplies = () => {
  const { data } = useSession();
  const { query } = useRouter();
  const h = query?.user_slug || data?.user?.username;

  return useInfiniteQuery(
    ['posts-replies', h],
    ({ pageParam = 1 }) =>
      API.get(`/post/v2/fetch/my/replies?u=${h}&pg=${pageParam}`).then(
        (response) => {
          return {
            nextCursor: pageParam + 1,
            data: response.data.message,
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

export const useMediaPosts = () => {
  const { data } = useSession();
  const { query } = useRouter();
  const h = query?.user_slug || data?.user?.username;

  return useInfiniteQuery(
    ['posts-media', h],
    ({ pageParam = 1 }) =>
      API.get(`/post/v2/fetch/my/media?u=${h}&pg=${pageParam}`).then(
        (response) => {
          return {
            nextCursor: pageParam + 1,
            data: response.data.message,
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

export const useUserActions = () => {
  const client = useQueryClient();

  const mute = useMutation(
    async (userHash: string) => {
      return API.get(`user/v2/mute/toggle`, {
        params: {
          h: userHash,
        },
      }).then((response) => {
        return {
          ...response.data,
          result: response.data.message === 'Muted User',
        };
      });
    },
    {
      onSuccess: (response) => {
        client.invalidateQueries({
          predicate: (q: any) => {
            return q.queryKey[0].includes('posts');
          },
        });

        toast(response.message, { type: 'info' });
      },
    }
  );

  const block = useMutation(
    async (userHash: string) => {
      return API.get(`/user/v2/block/toggle`, {
        params: {
          h: userHash,
        },
      }).then((response) => {
        return {
          ...response.data,
          result: response.data.message === 'Blocked User',
        };
      });
    },
    {
      onSuccess: (response) => {
        client.invalidateQueries({
          predicate: (q: any) => {
            return q.queryKey[0].includes('posts');
          },
        });

        toast(response.message, { type: 'info' });
      },
    }
  );

  const report = useMutation(
    async (values: any) => {
      return API.post(`/post/v2/report`, values);
    },
    {
      onSuccess: () => {
        client.invalidateQueries({
          predicate: (q: any) => {
            return q.queryKey[0].includes('posts');
          },
        });
      },
      onError: () => {
        toast(config.errorMessage, { type: 'info' });
      },
    }
  );

  return { mute, block, report };
};
