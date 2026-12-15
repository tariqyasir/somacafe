import { GetServerSideProps } from 'next';
import dynamic from 'next/dynamic';
import { getSession } from 'next-auth/react';

import { LiveStreamStartStreamingScreenProps } from '../../components/screens/Streaming/LiveStreamStartStreamingScreen';

const LiveStreamStartStreaming = dynamic<LiveStreamStartStreamingScreenProps>(
  () =>
    import(
      '../../components/screens/Streaming/LiveStreamStartStreamingScreen'
    ).then((screen) => screen.LiveStreamStartStreamingScreen),
  {
    ssr: false,
  }
);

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
    }, // will be passed to the page component as props
  };
};

export default LiveStreamStartStreaming;
