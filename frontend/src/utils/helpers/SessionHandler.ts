import { useEffect } from 'react';

import { useSession, signOut } from 'next-auth/react';

export const SessionHandler = () => {
  const session = useSession();

  useEffect(() => {
    if (session?.data?.error) {
      signOut();
    }
  }, [session]);

  return null;
};
