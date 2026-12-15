import { ReactNode } from 'react';

import classNames from 'classnames';
import cntl from 'cntl';
import { useRouter } from 'next/router';

import IconBackArrow from '@/assets/icons/back-arrow.svg';
import { ButtonIcon } from '@/components/atoms/buttons/ButtonIcon';

export type ButtonBackProps = {
  className?: string;
  children?: string | ReactNode;
  onClick?: (e: any) => void;
};

const rootStyles = cntl`
  button-back
`;

export const ButtonBack = ({ className, onClick }: ButtonBackProps) => {
  const { back } = useRouter();
  return (
    <div
      onClick={!onClick ? back : onClick}
      className={classNames(rootStyles, className)}
    >
      <ButtonIcon icon={<IconBackArrow />} />
    </div>
  );
};
