import * as React from 'react';

import clsx from 'classnames';
import NextLink from 'next/link';

// support both static and dynamic paths
export type Path = string | { as: string; href: string } | undefined;

// allow this component to accept all properties of an "a" tag
interface Props extends React.AnchorHTMLAttributes<HTMLElement> {
  to: Path;
  prefetch?: boolean;
  isLinkStyle?: boolean;
  onClick?: any;
  // ... more props we want to pass to Next Link
}

// eslint-disable-next-line react/display-name
export const Link = React.forwardRef(
  (
    { to, onClick, prefetch = false, isLinkStyle, ...props }: Props,
    ref: any
  ) => {
    const classNames = clsx(props.className, {
      'text-primary underline': isLinkStyle,
    });

    if (onClick) {
      return (
        <div
          onClick={onClick}
          {...props}
          className={clsx('cursor-pointer', props.className)}
        />
      );
    }

    if (typeof to === 'string') {
      return (
        <NextLink href={to} prefetch={prefetch}>
          <a
            {...props}
            ref={ref}
            className={classNames}
            onClick={(e) => {
              e.stopPropagation();
            }}
          />
        </NextLink>
      );
    }

    if (typeof to === 'object') {
      return (
        <NextLink href={to.href} as={to.as} prefetch={prefetch}>
          <a
            {...props}
            ref={ref}
            className={classNames}
            onClick={(e) => {
              e.stopPropagation();
            }}
          />
        </NextLink>
      );
    }

    return null;
  }
);

export default Link;
