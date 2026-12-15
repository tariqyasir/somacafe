import clsx from 'classnames';
import cntl from 'cntl';

import IconEllipsis from '@/assets/icons/ellipsis.svg';
import { Button } from '@/components/atoms/buttons/Button';
import { ButtonIcon } from '@/components/atoms/buttons/ButtonIcon';
import paths from '@/utils/constants/paths.constants';
import { logOut } from '@/utils/helpers/logOut';

import { Dropdown } from '../../common/Dropdown';
import { BlockUser } from '../BlockUser';

export type BlockProfileProps = {
  className?: string;
  image?: string | undefined;
  name: string | undefined;
  id: string;
  isAdmin: number;
};

const rootStyles = cntl`
  block-profile
  p-8
  cursor-pointer
  inline-flex
  items-center
  space-x-8
  transition-colors
  select-none
`;

export const BlockProfile = ({
  className,
  name,
  image,
  id,
  isAdmin,
}: BlockProfileProps) => {
  return (
    <div className={clsx(rootStyles, className)}>
      <BlockUser isReversed name={name} image={image} />
      <Dropdown
        trigger={<ButtonIcon className="button-user" icon={<IconEllipsis />} />}
      >
        <Button category="dropdownbutton" size="sm" to={paths.profile}>
          View profile
        </Button>
        {isAdmin === 1 ? (
          <Button category="dropdownbutton" size="sm" to={paths.profile}>
            Admin Console
          </Button>
        ) : null}
        <Button
          className="button-logout"
          category="dropdownbutton"
          size="sm"
          onClick={logOut}
        >
          Logout
        </Button>
      </Dropdown>

      <div className="hidden">{id}</div>
    </div>
  );
};
