import { GetServerSideProps } from 'next';
import { getSession } from 'next-auth/react';

import { CMSAffiliateScreen } from '@/components/screens/CMSAffiliateScreen';

const Affiliate = (props: any) => {
  return <CMSAffiliateScreen isAuth={props.isAuth} />;
};

export const getServerSideProps: GetServerSideProps = async (context) => {
  const session = await getSession(context);

  return {
    props: {
      isAuth: !!session,
    },
  };
};

export default Affiliate;
