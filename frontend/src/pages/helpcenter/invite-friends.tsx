import { GetServerSideProps } from 'next';
import { getSession } from 'next-auth/react';

import { HelpCenterInviteFriendsScreen } from '@/components/screens/HelpCenter/HelpCenterInviteFriendsScreen';

const HelpCenterInviteFriends = (props: any) => {
  return <HelpCenterInviteFriendsScreen isAuth={props.isAuth} />;
};

export const getServerSideProps: GetServerSideProps = async (context) => {
  const session = await getSession(context);

  return {
    props: {
      isAuth: !!session,
    },
  };
};

export default HelpCenterInviteFriends;
