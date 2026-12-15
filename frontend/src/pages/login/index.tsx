import { GetServerSideProps } from 'next';
import { getSession } from 'next-auth/react';

import { LoginScreen } from '@/components/screens/LoginScreen';

const Login = () => {
  return <LoginScreen />;
};

export const getServerSideProps: GetServerSideProps = async (context) => {
  const session = await getSession(context);

  if (session) {
    return {
      redirect: {
        destination: '/',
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

export default Login;
