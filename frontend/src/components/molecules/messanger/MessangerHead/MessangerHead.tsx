import { ReactNode } from 'react';

import classNames from 'classnames';
import cntl from 'cntl';
import { useRouter } from 'next/router';

import MessageIcon from '@/assets/icons/new-message.svg';
import SettingsIcon from '@/assets/icons/settings.svg';
import { ButtonIcon } from '@/components/atoms/buttons/ButtonIcon';
import { Link } from '@/components/atoms/common/Link';
import paths from '@/utils/constants/paths.constants';

export type MessangerHeadProps = {
  className?: string;
  children?: string | ReactNode;
};

const rootStyles = cntl`
  messanger-head
  h-[53px]
  flex
  justify-between
  items-center
`;

export const MessangerHead = ({ className }: MessangerHeadProps) => {
  const { push } = useRouter();
  return (
    <div className={classNames(rootStyles, className)}>
      <Link to={paths.messages} className="text-lg font-bold">
        Messages
      </Link>
      <div className="space-x-8 flex">
        <ButtonIcon
          onClick={() => push(paths.messageSettings)}
          icon={<SettingsIcon />}
        />
        <ButtonIcon
          onClick={() => push(paths.messageSearch)}
          icon={<MessageIcon />}
        />
      </div>
    </div>
  );
};
