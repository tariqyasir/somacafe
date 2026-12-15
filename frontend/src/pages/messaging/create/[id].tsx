import { GetServerSideProps } from 'next';
import { getSession } from 'next-auth/react';

import API from '@/service/api';
import paths from '@/utils/constants/paths.constants';

const Messaging = () => {
  return null;
};

export const getServerSideProps: GetServerSideProps = async (context) => {
  const session = await getSession(context);
  const token = session?.access_token as any;

  const id = context?.params?.id;

  const response = await API.post(
    `/messaging/v1/room/add`,
    { roomName: null, users: [id] },
    { headers: { token } }
  );

  if (!session) {
    return {
      redirect: {
        destination: paths.login,
        permanent: false,
      },
    };
  }

  if (response?.data?.id) {
    return {
      redirect: {
        destination: paths.message(response.data.id),
        permanent: false,
      },
    };
  }
  return {
    redirect: {
      destination: paths.home,
      permanent: false,
    },
  };
};

export default Messaging;
