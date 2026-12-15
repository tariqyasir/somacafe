import { GetServerSideProps } from 'next';
import { getSession } from 'next-auth/react';

import { RepliesScreenQuery } from '@/components/screens/Profile/RepliesScreen';

const Replies = () => {
  return <RepliesScreenQuery mine />;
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

export default Replies;
