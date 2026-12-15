/* eslint-disable no-param-reassign */
import { useMutation, useQuery, useQueryClient } from 'react-query';
import { toast } from 'react-toastify';

import API from '@/service/api';

export const useEmoji = () => {
  return useQuery(
    'emoji',
    () =>
      API.get(`/user/v2/emoji`).then((response: any) => {
        return response.data.result;
      }),
    {
      initialData: {},
    }
  );
};

export const useEmojiActions = () => {
  const client = useQueryClient();

  const upload = useMutation(
    async (values: any) => {
      const formData = new FormData();

      formData.append('emoji', values.emoji);
      formData.append('name', values.name);

      return API.post(`/user/v2/add-moji`, formData);
    },
    {
      onSuccess: () => {
        toast('Emoji was added', { type: 'success' });
        client.invalidateQueries('emoji');
      },
      onError: (error: any) => {
        toast(error.response.data.message, { type: 'error' });
      },
    }
  );

  const remove = useMutation(
    (name: string) => {
      return API.delete(`/user/v2/emoji/${name}`);
    },
    {
      onSuccess: () => {
        toast('Emoji was removed', { type: 'error' });
        client.invalidateQueries('emoji');
      },
    }
  );

  return { upload, remove };
};
