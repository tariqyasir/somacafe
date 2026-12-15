import { ReactNode } from 'react';

import classNames from 'classnames';
import cntl from 'cntl';

export type TermsButtonCollapseProps = {
  className?: string;
  children?: string | ReactNode;
};

const rootStyles = cntl`
  terms-button-collapse
`;

export const TermsButtonCollapse = ({
  className,
  children,
}: TermsButtonCollapseProps) => {
  return <div className={classNames(rootStyles, className)}>{children}</div>;
};
