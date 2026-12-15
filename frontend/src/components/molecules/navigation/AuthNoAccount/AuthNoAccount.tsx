import clsx from 'classnames';
import cntl from 'cntl';

import { Button } from '@/components/atoms/buttons/Button';
import paths from '@/utils/constants/paths.constants';

export type Props = {
  className?: string;
};

const rootStyles = cntl`
  auth-no-account
  flex
  justify-between
  items-center
`;

export const AuthNoAccount = ({ className }: Props) => {
  return (
    <div className={clsx(rootStyles, className)}>
      <span>Did you have account?</span>
      <Button isAuto to={paths.login}>
        Login
      </Button>
    </div>
  );
};

export default AuthNoAccount;
