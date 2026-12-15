import { useRouter } from 'next/router';
import { useQuery } from 'react-query';

interface QueryConfigProps {
  onSettled?: (data: unknown, error: unknown) => void;
}

interface UseSessionProps {
  required?: boolean;
  redirectTo?: string;
  redirectIfFound?: boolean;
  queryConfig?: QueryConfigProps;
}

export async function fetchSession() {
  const res = await fetch('/api/auth/session');
  const session = await res.json();

  if (Object.keys(session).length) {
    return session;
  }

  return null;
}

export function useSession({
  required,
  redirectIfFound,
  redirectTo = '/login',
  queryConfig = {},
}: UseSessionProps = {}) {
  const { query, push } = useRouter();
  const callbackUrl = query?.callbackUrl || '/';
  const reactQuery = useQuery(['session'], fetchSession, {
    ...queryConfig,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    onSettled(data, error) {
      if (queryConfig.onSettled) queryConfig.onSettled(data, error);
      if (redirectIfFound && data) {
        push(callbackUrl as string);
      }
      if (data || !required) return;

      push(redirectTo);
    },
  });

  return reactQuery;
}
