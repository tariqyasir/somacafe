import { GetServerSideProps } from 'next';
import { getSession } from 'next-auth/react';

import { FollowingScreenQuery } from '@/components/screens/Profile/FollowingScreen';

const Following = () => {
  return <FollowingScreenQuery mine />;
};

export const getServerSideProps: GetServerSideProps = async (context) => {
  const session = await getSession(context);

  if (!session) {
    return {
      redirect: {
        destination: '/login',
        permanent: false,
      },
    };
  }

  return {
    props: {
      session,
    },
  };
};

export default Following;
