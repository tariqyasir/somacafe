import { GetServerSideProps } from 'next';
import { getSession } from 'next-auth/react';

import { HelpCenterBugReportScreen } from '@/components/screens/HelpCenter/HelpCenterBugReportScreen';

const HelpCenterBugReport = (props: any) => {
  return <HelpCenterBugReportScreen isAuth={props.isAuth} />;
};

export const getServerSideProps: GetServerSideProps = async (context) => {
  const session = await getSession(context);

  return {
    props: {
      isAuth: !!session,
    },
  };
};

export default HelpCenterBugReport;
