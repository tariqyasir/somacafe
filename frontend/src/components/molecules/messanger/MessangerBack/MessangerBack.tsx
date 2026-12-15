import classNames from 'classnames';

import { ButtonBack } from '@/components/atoms/buttons/ButtonBack';

export type MessangerBackProps = {
  className?: string;
  title?: string;
  onClick?: () => void;
};

export const MessangerBack = ({
  className,
  title,
  onClick,
}: MessangerBackProps) => {
  return (
    <div className={classNames('flex items-center space-x-[16px]', className)}>
      <ButtonBack onClick={onClick} />
      <div className="font-bold text-[16px]">{title}</div>
    </div>
  );
};
