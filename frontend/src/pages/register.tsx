import { GetServerSideProps } from 'next';
import { getSession } from 'next-auth/react';

import { RegisterScreen } from '@/components/screens/RegisterScreen';

const Register = () => {
  return <RegisterScreen />;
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

export default Register;
