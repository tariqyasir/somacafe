import { useState } from 'react';

import clsx from 'classnames';
import cntl from 'cntl';
import { Collapse } from 'react-collapse';

import IconArrow from '@/assets/icons/arrow-down.svg';
import {
  ButtonNavigation,
  ButtonNavigationProps,
} from '@/components/atoms/buttons/ButtonNavigation';

export interface ButtonNavigationCollapseProps extends ButtonNavigationProps {
  className?: string;
  label?: string;
}

const rootStyles = cntl`
  button-navigation-collapse
`;

export const ButtonNavigationCollapse = ({
  className,
  children,
  to,
  icon,
  isActive,
  isSecondary,
  label,
}: ButtonNavigationCollapseProps) => {
  const [isOpen, setOpen] = useState(false);
  const initialStyle = isOpen
    ? { height: 'auto', overflow: 'initial' }
    : { height: '0px', overflow: 'hidden' };

  return (
    <div className={rootStyles}>
      <ButtonNavigation
        icon={icon}
        className={clsx('w-full', className)}
        to={to}
        isActive={isActive}
        onClick={() => setOpen(!isOpen)}
        isSecondary={isSecondary}
        rightSlot={
          <IconArrow
            className={clsx('h-12 w-12 fill-current transition-transform', {
              'rotate-180': isOpen,
            })}
          />
        }
      >
        {label}
      </ButtonNavigation>
      <Collapse
        theme={{ collapse: 'transition-height' }}
        initialStyle={initialStyle}
        isOpened={isOpen}
      >
        {children}
      </Collapse>
    </div>
  );
};
