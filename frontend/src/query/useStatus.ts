import { useQuery } from 'react-query';

import API from '@/service/api';
import { getCurrentTimestamp } from '@/utils/helpers/timestamp';

export const useStatus = () => {
  return useQuery(
    'status',
    () =>
      API.get(`/status/v1/latest?since=${getCurrentTimestamp()}`)
        .then((response) => response.data.data)
        .catch(() => {
          console.log('message');
        }),
    {
      refetchInterval: 5000,
    }
  );
};
