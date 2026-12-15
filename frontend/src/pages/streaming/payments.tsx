import { GetServerSideProps } from 'next';
import { getSession } from 'next-auth/react';

import { LiveStreamPaymentScreen } from '@/components/screens/Streaming/LiveStreamPaymentScreen';

const LiveStreamPayment = () => {
  return <LiveStreamPaymentScreen />;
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
    }, // will be passed to the page component as props
  };
};

export default LiveStreamPayment;
