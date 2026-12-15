import { ReactNode } from 'react';

import classNames from 'classnames';
import cntl from 'cntl';

export type MessangerSettingsProps = {
  className?: string;
  children?: string | ReactNode;
};

const rootStyles = cntl`
  messanger-settings
`;

export const MessangerSettings = ({
  className,
  children,
}: MessangerSettingsProps) => {
  return <div className={classNames(rootStyles, className)}>{children}</div>;
};
