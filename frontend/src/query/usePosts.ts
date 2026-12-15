import { useEffect } from 'react';

import { useRouter } from 'next/router';
import {
  useQuery,
  useMutation,
  useQueryClient,
  useInfiniteQuery,
} from 'react-query';
import { toast } from 'react-toastify';

import API from '@/service/api';
import paths from '@/utils/constants/paths.constants';
import { optimistic } from '@/utils/helpers/optimistic';
import { updateCurrentTimestamp } from '@/utils/helpers/timestamp';

import { useSession } from './useSession';

function getFormPostData(values: any) {
  const formData = new FormData();

  if (values.content) formData.append('content', values.content);
  if (values.metaInfo) formData.append('metaInfo', values.metaInfo);
  if (values.metaAttach) {
    formData.append('metaAttach', values.metaAttach, values.metaAttach.name);
  }
  if (values.attachments) {
    values.attachments.forEach((file: any) => {
      if (file.name) {
        formData.append('attachments[]', file, file.name);
      }

      if (file.src) {
        formData.append('attachments[]', JSON.stringify(file));
      }
    });
  }
  if (values.privacy !== undefined && values.privacy !== null)
    formData.append('privacy', values.privacy);
  if (values.parentPostHash)
    formData.append('parentPostHash', values.parentPostHash);
  if (values.gif) formData.append('gif', values.gif);
  if (values.type) formData.append('type', values.type);
  if (values.poll) formData.append('poll', JSON.stringify(values.poll));
  if (values.src) formData.append('src', values.src);
  return formData;
}

function getMetaUpdateFormPostData(values: any) {
  const formData = new FormData();
  if (values.title) formData.append('title', values.title);
  if (values.description) formData.append('description', values.description);
  if (values.privacy !== null && values.privacy !== undefined)
    formData.append('privacy', values.privacy);
  if (values.attachment)
    formData.append('attachment', values.attachment, values.attachment.name);
  return formData;
}

export const useFeedPosts = () => {
  const { data } = useSession();
  const query = useInfiniteQuery(
    ['posts-feed', data?.user?.id],
    ({ pageParam = 1 }) =>
      API.get(`/post/v2/posts-feed?pg=${pageParam}`).then((response) => {
        if (pageParam === 1) {
          updateCurrentTimestamp();
        }

        return {
          nextCursor: pageParam + 1,
          data: response.data.posts,
        };
      }),
    {
      enabled: !!data,
      getNextPageParam: (nextPage) =>
        nextPage.data.length > 0 ? nextPage.nextCursor : null,
    }
  );

  useEffect(() => {
    function handleScroll() {
      if (window.scrollY === 0) {
        query.refetch();
      }
    }
    window.addEventListener('scroll', handleScroll);

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return query;
};

export const usePostMeta = (
  type: 'post' | 'comment' | 'reply' | 'share',
  id?: string
) => {
  const { query: rq } = useRouter();
  const postId = id || rq?.post_id;

  return useInfiniteQuery(
    ['posts-comments', postId],
    ({ pageParam = 1 }) =>
      API.get(
        `/post/v2/posts-meta?pg=${pageParam}&h=${postId}&type=${type}`
      ).then((response) => {
        return {
          nextCursor: pageParam + 1,
          data: response.data.posts,
        };
      }),
    {
      getNextPageParam: (nextPage) =>
        nextPage.data.length > 0 ? nextPage.nextCursor : null,
    }
  );
};

export const useStream = () => {
  const getStreamInfo = useMutation(
    async (streamId: any) => {
      return API.get(`/stream/v1/streaminfo?stream_id=${streamId}`).then(
        async (response) => {
          const { data } = response;
          return data;
        }
      );
    },
    {
      onError: (error: any) => {
        toast(error?.response?.data?.message, { type: 'error' });
      },
    }
  );
  return { getStreamInfo };
};

export const usePost = (id?: string, options = {}) => {
  const { query: rq } = useRouter();
  const postId = id || rq?.post_id;

  const query = useQuery(
    [`post`, postId],
    () =>
      API.get(`/post/v2/posts-feed?h=${postId}`).then(
        (response) => response.data.post
      ),
    {
      enabled: !!postId,
      ...options,
    }
  );

  return query;
};

export const usePostActions = () => {
  const client = useQueryClient();
  const { pathname } = useRouter();

  const createPost = useMutation(
    async (values: any) => {
      return API.post(`/post/v2/new`, getFormPostData(values)).then(
        async (response) => {
          const data = response.data.message;

          if (
            (!values.content && !values.metaInfo) ||
            data.postType === 'quote' ||
            data.postType === 'comment'
          ) {
            await optimistic(client, values.parentPostHash, 'update');
          } else {
            await optimistic(client, data.id, 'create');
          }

          return data;
        }
      );
    },
    {
      onSuccess: (data) => {
        const username = `@${
          data?.quoted_post?.user?.username || data.user.username
        }`;

        if (data.postType === 'post') {
          toast(`Posted`, { type: 'success' });
        }

        if (data.postType === 'share') {
          toast(`Shared ${username} post`, { type: 'success' });
        }

        if (data.postType === 'quote') {
          toast(`Quoted ${username} post`, { type: 'success' });
        }

        if (data.postType === 'comment') {
          toast(`Replied to ${username} post`, {
            type: 'success',
          });
        }

        if (pathname !== paths.home) {
          client.invalidateQueries({
            predicate: (q: any) => {
              const key = q.queryKey[0];

              return key.includes('posts');
            },
          });
        }
      },
      onError: (error: any) => {
        toast(error?.response?.data?.message, { type: 'error' });
      },
    }
  );

  const like = useMutation(async (post: any) => {
    return API.post(`/post/v2/like/toggle`, { post }).then(async () => {
      await optimistic(client, post, 'update');
    });
  });

  const vote = useMutation(async (values: any) => {
    return API.post(`/post/v2/vote`, {
      postId: values.postId,
      voteId: values.voteId,
    });
  });

  const deletePost = useMutation(
    async (post: string) => {
      const parentResult = await API.get(`/post/v2/posts-feed?h=${post}`)
        .then((res) => res.data.post)
        .catch(() => null);

      return API.delete(`/post/v2/remove/${post}`).then(async () => {
        await optimistic(client, post, 'delete');
        if (parentResult?.parent_post_id) {
          await optimistic(client, parentResult.parent_post_id, 'update');
        }
      });
    },
    {
      onSuccess: () => {
        toast('Post removed', { type: 'error' });
      },
    }
  );

  const editPost = useMutation(
    (values: any) => {
      return API.put(
        `/post/v2/update/${values.parentPostHash}`,
        getFormPostData(values)
      ).then(async (response) => {
        const data = response.data.message;

        await optimistic(client, data.id, 'update');

        return data;
      });
    },
    {
      onSuccess: () => {
        toast('Post updated', { type: 'success' });
        client.invalidateQueries({
          predicate: (q: any) => {
            const key = q.queryKey[0];

            return key.includes('posts');
          },
        });
      },
      onError: () => {
        toast('Something went wrong', { type: 'error' });
      },
    }
  );

  const updateLinkMeta = useMutation(
    (values: any) => {
      return API.put(
        `/stream/v1/updateMeta/${values.streamId}`,
        getMetaUpdateFormPostData(values)
      ).then((res: any) => {
        const { data } = res;
        return data;
      });
    },
    {
      onSuccess: () => {
        toast('updated', { type: 'success' });
      },
      onError: () => {
        toast('update failed', { type: 'error' });
      },
    }
  );

  return { createPost, like, deletePost, editPost, vote, updateLinkMeta };
};

export const useUserPosts = (isStream?: boolean) => {
  const { data } = useSession();
  const { query, replace } = useRouter();

  const h = query?.user_slug || data?.user?.username;

  return useInfiniteQuery(
    ['posts-profile', h],
    ({ pageParam = 1 }) =>
      API.get(
        `/post/v2/by-username?pg=${pageParam}&u=${h}${
          isStream ? '&isStream=true' : ''
        }`
      ).then((response) => {
        return {
          nextCursor: pageParam + 1,
          data: response.data.posts,
        };
      }),
    {
      enabled: !!data,

      getNextPageParam: (nextPage) =>
        nextPage.data.length > 0 ? nextPage.nextCursor : null,

      retry: false,
      onError: () => {
        replace(paths.searchPeople(h));
      },
    }
  );
};

export const usePostShares = (enabled: boolean, id?: string) => {
  const { query } = useRouter();
  const postId = id || query?.post_id;

  return useQuery(
    [`post-shares`, postId],
    () =>
      API.get(`/post/v2/users/who/shared?h=${postId}`).then(
        (response) => response.data.userList
      ),
    {
      enabled: !!postId && enabled,
    }
  );
};

export const usePostLikes = (enabled: boolean, id?: string) => {
  const { query } = useRouter();
  const postId = id || query?.post_id;

  return useQuery(
    [`post-likes`, postId],
    () =>
      API.get(`/post/v2/users/who/liked?h=${postId}`).then(
        (response) => response.data.userList
      ),
    {
      enabled: !!postId && enabled,
    }
  );
};

export const usePostQuotes = (id?: string) => {
  const { query, isReady } = useRouter();
  const h = id || query?.post_id;

  return useInfiniteQuery(
    ['post-quotes', h],
    ({ pageParam = 1 }) =>
      API.get(`/post/v2/list/quoted?h=${h}&pg=${pageParam}`).then(
        (response) => {
          return {
            nextCursor: pageParam + 1,
            data: response.data.postList,
          };
        }
      ),
    {
      enabled: isReady,
      getNextPageParam: (nextPage) =>
        nextPage.data.length > 0 && nextPage.data.length === 20
          ? nextPage.nextCursor
          : false,
    }
  );
};

export const generateOriginVideoThumbnail = (
  video: any,
  setVideoUploadProgress: any,
  setVideoThumbsnail: any
) => {
  return API.post(
    'post/v2/generate-origin-video-thumbnail',
    { src: video },
    {
      onUploadProgress: (progressEvent: ProgressEvent) => {
        const progress = Math.round(
          (progressEvent.loaded * 100) / progressEvent.total
        );
        setVideoUploadProgress({
          stage: 'uploading',
          progress,
        });
      },
    }
  )
    .then((response) => {
      if (response.data.thumbnails && response.data.thumbnails.length > 0) {
        setVideoThumbsnail(response.data.thumbnails);
      }
    })
    .finally(() => {
      setVideoUploadProgress({
        stage: null,
        progress: null,
      });
    });
};

export const generateVideoThumbnail = (
  file: any,
  setVideoUploadProgress: any,
  setVideoThumbsnail: any
) => {
  return API.post(`/post/v2/generate-video-thumbnail`, getFormPostData(file), {
    onUploadProgress: (progressEvent: ProgressEvent) => {
      const progress = Math.round(
        (progressEvent.loaded * 100) / progressEvent.total
      );
      setVideoUploadProgress({
        stage: 'uploading',
        progress,
      });
    },
  })
    .then((response) => {
      if (response.data.thumbnails && response.data.thumbnails.length > 0) {
        setVideoThumbsnail(response.data.thumbnails);
      }
    })
    .finally(() => {
      setVideoUploadProgress({
        stage: null,
        progress: null,
      });
    });
};
