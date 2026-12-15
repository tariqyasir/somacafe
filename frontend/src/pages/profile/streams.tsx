import { GetServerSideProps } from 'next';
import { getSession } from 'next-auth/react';

import { StreamsScreenQuery } from '@/components/screens/Profile/StreamsScreen';

const Streams = () => {
  return <StreamsScreenQuery mine />;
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

export default Streams;
