import { GetServerSideProps } from 'next';
import { getSession } from 'next-auth/react';

import { ForgotScreen } from '@/components/screens/ForgotScreen';
import { useAuth } from '@/query/useAuth';

const Forgot = () => {
  const { forgot } = useAuth();

  return <ForgotScreen onSubmit={forgot} />;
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

export default Forgot;
