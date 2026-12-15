import { useMutation } from 'react-query';
import { toast } from 'react-toastify';

import API from '@/service/api';

export const useInviteActions = () => {
  const invite = useMutation(
    async (values: any) => {
      return API.post(`/user/v2/invite`, values).catch((error) => {
        return Promise.reject(error);
      });
    },
    {
      onSuccess: () => {
        toast('Friend invited', { type: 'success' });
      },
      onError: (error: any) => {
        toast(error.response.data.message, { type: 'error' });
      },
    }
  );

  return { invite };
};
