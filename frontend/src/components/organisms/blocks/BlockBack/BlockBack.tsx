import { ReactNode } from 'react';

import classNames from 'classnames';

import { ButtonBack } from '@/components/atoms/buttons/ButtonBack';
import { Title } from '@/components/atoms/common/Title';

export type BlockBackProps = {
  className?: string;
  children?: string | ReactNode;
};

export const BlockBack = ({ className, children }: BlockBackProps) => {
  return (
    <div
      className={classNames(
        'flex-row bg-white dark:bg-dark py-[8px] rounded-xl hidden lg:flex',
        className
      )}
    >
      <ButtonBack />
      <Title>{children}</Title>
    </div>
  );
};
