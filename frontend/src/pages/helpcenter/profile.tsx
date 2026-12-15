import { GetServerSideProps } from 'next';
import { getSession } from 'next-auth/react';

import { HelpCenterProfileScreen } from '@/components/screens/HelpCenter/HelpCenterProfileScreen';

const HelpCenterProfile = (props: any) => {
  return <HelpCenterProfileScreen isAuth={props.isAuth} />;
};

export const getServerSideProps: GetServerSideProps = async (context) => {
  const session = await getSession(context);

  return {
    props: {
      isAuth: !!session,
    },
  };
};

export default HelpCenterProfile;
