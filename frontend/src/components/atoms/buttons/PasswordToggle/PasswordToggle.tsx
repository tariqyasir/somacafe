import clsx from 'classnames';
import cntl from 'cntl';

import IconEyeHidden from '@/assets/icons/eye-hidden.svg';
import IconEyeVisible from '@/assets/icons/eye-visible.svg';

export type Props = {
  className?: string;
  isActive?: boolean;
  onChange: (isActive: boolean, type: 'text' | 'password') => void;
};

const rootStyles = cntl`
  password-toggle
  bg-primary
  w-[52px]
  h-[45px]
  flex
  items-center
  justify-center
  rounded-tr-full
  rounded-br-full
  cursor-pointer
  hover:bg-primary-darken
`;

const iconStyles = cntl`
  fill-current
  text-white
  w-20
  h-20
`;

export const PasswordToggle = ({ className, onChange, isActive }: Props) => {
  return (
    <div
      className={clsx(rootStyles, className)}
      onClick={() => {
        onChange(!isActive, !isActive ? 'text' : 'password');
      }}
    >
      {isActive ? (
        <IconEyeVisible className={iconStyles} />
      ) : (
        <IconEyeHidden className={iconStyles} />
      )}
    </div>
  );
};

export default PasswordToggle;
