import { GetServerSideProps } from 'next';
import { getSession } from 'next-auth/react';

import { ProfileScreenQuery } from '@/components/screens/ProfileScreen';

const Profile = () => {
  return <ProfileScreenQuery mine />;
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
    },
  };
};

export default Profile;
