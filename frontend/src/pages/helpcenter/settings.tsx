import { GetServerSideProps } from 'next';
import { getSession } from 'next-auth/react';

import { HelpCenterSettingsScreen } from '@/components/screens/HelpCenter/HelpCenterSettingsScreen';

const HelpCenterSettings = (props: any) => {
  return <HelpCenterSettingsScreen isAuth={props.isAuth} />;
};

export const getServerSideProps: GetServerSideProps = async (context) => {
  const session = await getSession(context);

  return {
    props: {
      isAuth: !!session,
    },
  };
};

export default HelpCenterSettings;
