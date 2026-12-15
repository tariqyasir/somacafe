import Router from 'next/router';
import { signOut } from 'next-auth/react';

import paths from '../constants/paths.constants';

export const logOut = async () => {
  const { asPath, push } = Router;

  localStorage.removeItem('token');
  await signOut({ redirect: false });
  push(`${paths.login}?callbackUrl=${asPath}`);
};
