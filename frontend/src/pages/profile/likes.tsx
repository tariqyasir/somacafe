import { GetServerSideProps } from 'next';
import { getSession } from 'next-auth/react';

import { LikesScreenQuery } from '@/components/screens/Profile/LikesScreen';

const Likes = () => {
  return <LikesScreenQuery mine />;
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

export default Likes;
