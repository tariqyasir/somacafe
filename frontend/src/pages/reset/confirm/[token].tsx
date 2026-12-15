import { GetServerSideProps } from 'next';
import { getSession } from 'next-auth/react';

import { ResetScreen } from '@/components/screens/ResetScreen';
import { useAuth } from '@/query/useAuth';

const Reset = () => {
  const { reset } = useAuth();

  return <ResetScreen onSubmit={reset} />;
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

export default Reset;
