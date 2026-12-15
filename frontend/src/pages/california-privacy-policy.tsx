import { GetServerSideProps } from 'next';
import { getSession } from 'next-auth/react';

import { CMSCaliforniaPrivacyPolicyScreen } from '@/components/screens/CMSCaliforniaPrivacyPolicyScreen';

const CAPrivacy = (props: any) => {
  return <CMSCaliforniaPrivacyPolicyScreen isAuth={props.isAuth} />;
};

export const getServerSideProps: GetServerSideProps = async (context) => {
  const session = await getSession(context);

  return {
    props: {
      isAuth: !!session,
    },
  };
};

export default CAPrivacy;
