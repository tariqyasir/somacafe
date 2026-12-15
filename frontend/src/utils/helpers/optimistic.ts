import API from '@/service/api';

export const optimistic = async (client: any, id: any, type: any) => {
  let result = null as any;

  if (type !== 'delete') {
    result = await API.get(`/post/v2/posts-feed?h=${id}`)
      .then((res) => {
        return {
          ...res.data.post,
          quoted_post:
            res.data.post.postType !== 'comment'
              ? res.data.post.quoted_post
              : null,
        };
      })
      .catch(() => null);
  }

  client.invalidateQueries('post');

  client.cancelQueries({
    predicate: (q: any) => {
      const key = q.queryKey[0];

      return key.includes('posts');
    },
  });

  client.setQueriesData(
    {
      predicate: (q: any) => {
        const key = q.queryKey[0];

        return key.includes('posts');
      },
    },
    (oldData: any) => {
      if (oldData) {
        let newData = oldData;

        if (result) {
          if (type === 'create') {
            newData.pages[0].data.unshift(result);
          }

          if (type === 'update') {
            newData = {
              ...oldData,
              pages: oldData.pages.map((page: any) => {
                return {
                  nextCursor: page.nextCursor,
                  data: page.data.map((item: any) => {
                    if (item.id === result.id) {
                      return result;
                    }

                    return item;
                  }),
                };
              }),
            };
          }
        }

        if (type === 'delete') {
          newData = {
            ...oldData,
            pages: oldData.pages.map((page: any) => {
              return {
                nextCursor: page.nextCursor,
                data: page.data.filter((item: any) => {
                  return item.id !== id;
                }),
              };
            }),
          };
        }

        return newData;
      }

      return oldData;
    }
  );
};
