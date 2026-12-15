import { GetServerSideProps } from 'next';
import { getSession } from 'next-auth/react';

import { HelpCenterStreamingScreen } from '@/components/screens/HelpCenter/HelpCenterStreamingScreen';

const HelpCenterStreaming = (props: any) => {
  return <HelpCenterStreamingScreen isAuth={props.isAuth} />;
};

export const getServerSideProps: GetServerSideProps = async (context) => {
  const session = await getSession(context);

  return {
    props: {
      isAuth: !!session,
    },
  };
};

export default HelpCenterStreaming;
