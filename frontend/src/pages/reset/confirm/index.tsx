import { GetServerSideProps } from 'next';
import { useRouter } from 'next/router';
import { getSession } from 'next-auth/react';

import { ForgotCodeScreen } from '@/components/screens/ForgotCodeScreen';
import paths from '@/utils/constants/paths.constants';

const Forgot = () => {
  const { push } = useRouter();

  return (
    <ForgotCodeScreen onSubmit={({ code }) => push(`${paths.reset}/${code}`)} />
  );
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
