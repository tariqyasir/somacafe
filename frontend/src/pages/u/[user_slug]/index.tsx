import { GetServerSideProps } from 'next';
import { getSession } from 'next-auth/react';

import { ProfileScreenQuery } from '@/components/screens/ProfileScreen';
import paths from '@/utils/constants/paths.constants';

const Profile = () => {
  return <ProfileScreenQuery />;
};

export const getServerSideProps: GetServerSideProps = async (context) => {
  const session = await getSession(context);

  if (!session) {
    return {
      redirect: {
        destination: paths.login,
        permanent: false,
      },
    };
  }

  return {
    props: {
      session,
      // data,
    },
  };
};

export default Profile;
