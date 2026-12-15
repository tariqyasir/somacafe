import { GetServerSideProps } from 'next';
import { getSession } from 'next-auth/react';

import { HelpCenterMessagingScreen } from '@/components/screens/HelpCenter/HelpCenterMessagingScreen';

const HelpCenterMessaging = (props: any) => {
  return <HelpCenterMessagingScreen isAuth={props.isAuth} />;
};

export const getServerSideProps: GetServerSideProps = async (context) => {
  const session = await getSession(context);

  return {
    props: {
      isAuth: !!session,
    },
  };
};

export default HelpCenterMessaging;
