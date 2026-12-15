import { GetServerSideProps } from 'next';
import { getSession } from 'next-auth/react';

import { HelpCenterNotificationsScreen } from '@/components/screens/HelpCenter/HelpCenterNotificationsScreen';

const HelpCenterNotifications = (props: any) => {
  return <HelpCenterNotificationsScreen isAuth={props.isAuth} />;
};

export const getServerSideProps: GetServerSideProps = async (context) => {
  const session = await getSession(context);

  return {
    props: {
      isAuth: !!session,
    },
  };
};

export default HelpCenterNotifications;
