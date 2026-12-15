import { GetServerSideProps } from 'next';
import { getSession } from 'next-auth/react';

import { TitleCMSPages } from '@/components/atoms/typography/TitleCMSPages';
import { BlockTermsOfService } from '@/components/organisms/blocks/BlockTermsOfService';
import { CMSLastUpdated } from '@/components/organisms/common/CMSLastUpdated';
import { PolicyScreen } from '@/components/screens/PolicyScreen';

const TermsOfService = (props: any) => {
  return (
    <PolicyScreen isAuth={props.isAuth} title="Terms of Service">
      <TitleCMSPages className="mb-8">Terms of Service</TitleCMSPages>
      <CMSLastUpdated />
      <BlockTermsOfService />
    </PolicyScreen>
  );
};

export const getServerSideProps: GetServerSideProps = async (context) => {
  const session = await getSession(context);

  return {
    props: {
      isAuth: !!session,
    },
  };
};

export default TermsOfService;
