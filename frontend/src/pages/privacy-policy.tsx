import { GetServerSideProps } from 'next';
import { getSession } from 'next-auth/react';

import { TitleCMSPages } from '@/components/atoms/typography/TitleCMSPages';
import { BlockPolicy } from '@/components/organisms/blocks/BlockPolicy';
import { CMSLastUpdated } from '@/components/organisms/common/CMSLastUpdated';
import { PolicyScreen } from '@/components/screens/PolicyScreen';

const Policy = (props: any) => {
  return (
    <PolicyScreen isAuth={props.isAuth} title="Privacy policy">
      <TitleCMSPages className="mb-8">Privacy Policy</TitleCMSPages>

      <CMSLastUpdated />
      <BlockPolicy />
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

export default Policy;
