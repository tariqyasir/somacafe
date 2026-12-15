import { useEffect } from 'react';

import { GetServerSideProps } from 'next';
import Router from 'next/router';
import { getSession } from 'next-auth/react';

import { Spinner } from '@/components/atoms/common/Spinner';
import { PostDetailQuery } from '@/components/screens/PostDetail';
import API from '@/service/api';
import { getMetaFromPost } from '@/utils/helpers/getMetaFromPost';

const Index = ({
  initialData,
  host,
  session,
}: {
  initialData: any;
  session: any;
  host: string;
}) => {
  useEffect(() => {
    if (!session) {
      Router.replace('/login');
    }
  }, [session]);

  return (
    <>
      {getMetaFromPost(initialData, host)}
      {session ? (
        <PostDetailQuery initialData={initialData} />
      ) : (
        <Spinner className="h-[var(--app-height)]" />
      )}
    </>
  );
};

export const getServerSideProps: GetServerSideProps = async (context) => {
  const session = await getSession(context);
  const { host } = context.req.headers;
  const token = session?.access_token as any;

  const initialData = await API.get(
    token
      ? `/post/v2/posts-feed?h=${context.query.post_id}` // use private
      : `/post/v2/copy/${context.query.post_id}`, // use public
    {
      headers: {
        token,
      },
    }
  ).then((response) => response.data.post);

  return {
    props: {
      initialData,
      host,
      session,
      key: context.query.post_id,
    }, // will be passed to the page component as props
  };
};

export default Index;
