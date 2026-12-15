import { GetServerSideProps } from 'next';
import { getSession } from 'next-auth/react';

import { HelpCenterAuthenticationScreen } from '@/components/screens/HelpCenter/HelpCenterAuthenticationScreen';

const HelpCenterAuthentication = (props: any) => {
  return <HelpCenterAuthenticationScreen isAuth={props.isAuth} />;
};

export const getServerSideProps: GetServerSideProps = async (context) => {
  const session = await getSession(context);

  return {
    props: {
      isAuth: !!session,
    },
  };
};

export default HelpCenterAuthentication;
