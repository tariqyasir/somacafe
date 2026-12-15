import { GetServerSideProps } from 'next';
import { getSession } from 'next-auth/react';

import { FollowerScreenQuery } from '@/components/screens/Profile/FollowerScreen';

const Follower = () => {
  return <FollowerScreenQuery mine />;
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

export default Follower;
