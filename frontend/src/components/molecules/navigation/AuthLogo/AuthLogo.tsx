import clsx from 'classnames';
import cntl from 'cntl';

import IconLogo from '@/assets/icons/logo-full.svg';
import { Link } from '@/components/atoms/common/Link';
import paths from '@/utils/constants/paths.constants';

export type Props = {
  className?: string;
};

const rootStyles = cntl`
  auth-logo
  text-center
`;

export const AuthLogo = ({ className }: Props) => {
  return (
    <Link to={paths.login} className={clsx(rootStyles, className)}>
      <IconLogo className="fill-current h-[36px] lg:h-[95px] max-w-full w-auto m-auto mb-8" />
      <div className="text-xl lg:text-3xl text-primary font-bold mb-40">
        The Livestreaming Revolution
      </div>
    </Link>
  );
};

export default AuthLogo;
