import { GetServerSideProps } from 'next';
import { getSession } from 'next-auth/react';

import { CMSTermsOfSaleScreen } from '@/components/screens/CMSTermsOfSaleScreen';

const Termsofsale = (props: any) => {
  return <CMSTermsOfSaleScreen isAuth={props.isAuth} />;
};

export const getServerSideProps: GetServerSideProps = async (context) => {
  const session = await getSession(context);

  return {
    props: {
      isAuth: !!session,
    },
  };
};

export default Termsofsale;
