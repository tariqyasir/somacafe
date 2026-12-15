import { GetServerSideProps } from 'next';
import { getSession } from 'next-auth/react';

import { LiveStreamBillingScreen } from '@/components/screens/Streaming/LiveStreamBillingScreen';

const LiveStreamBilling = () => {
  return <LiveStreamBillingScreen />;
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

export default LiveStreamBilling;
