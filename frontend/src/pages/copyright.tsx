import { GetServerSideProps } from 'next';
import { getSession } from 'next-auth/react';

import { CMSCopyrightScreen } from '@/components/screens/CMSCopyrightScreen';

const Copyright = (props: any) => {
  return <CMSCopyrightScreen isAuth={props.isAuth} />;
};

export const getServerSideProps: GetServerSideProps = async (context) => {
  const session = await getSession(context);

  return {
    props: {
      isAuth: !!session,
    },
  };
};

export default Copyright;
