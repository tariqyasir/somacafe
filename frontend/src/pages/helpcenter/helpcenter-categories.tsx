import { GetServerSideProps } from 'next';
import { getSession } from 'next-auth/react';

import { HelpCenterCategoryScreen } from '@/components/screens/HelpCenter/HelpCenterCategoryScreen';

const HelpCenterCategory = (props: any) => {
  return <HelpCenterCategoryScreen isAuth={props.isAuth} />;
};

export const getServerSideProps: GetServerSideProps = async (context) => {
  const session = await getSession(context);

  return {
    props: {
      isAuth: !!session,
    },
  };
};

export default HelpCenterCategory;
