import parse from 'html-react-parser';

import { Link } from '@/components/atoms/common/Link';

import paths from '../constants/paths.constants';

export const parseHTML = (string: string, meta?: string) => {
  if (!string) return null;

  // eslint-disable-next-line no-control-regex
  return parse(string.replace(/\u0001/g, '<br />'), {
    replace: (domNode: any) => {
      if (domNode.type === 'text') {
        return (
          <span>
            {domNode.data.split(' ').map((item: any) => {
              if (item.startsWith('http')) {
                const metadata = JSON.parse(meta || '[]')?.[0];

                if (metadata?.title) {
                  return null;
                }

                return (
                  <>
                    <Link to={item} target="_blank" isLinkStyle>
                      {item}
                    </Link>{' '}
                  </>
                );
              }
              if (item.startsWith('#')) {
                return (
                  <>
                    <Link to={paths.searchLatest(item)} isLinkStyle>
                      {item}
                    </Link>{' '}
                  </>
                );
              }
              if (item.startsWith('@')) {
                return (
                  <>
                    <Link to={paths.user(item.replace('@', ''))} isLinkStyle>
                      {item}
                    </Link>{' '}
                  </>
                );
              }
              return `${item} `;
            })}
          </span>
        );
      }

      if (domNode.name === 'a') {
        const isBrowser = typeof window !== 'undefined';
        const isExternal = isBrowser
          ? !domNode.attribs.href?.includes(window.location.hostname)
          : false;
        const metadata = JSON.parse(meta || '[]')?.[0];

        if (metadata?.title && domNode.attribs.href === metadata?.url) {
          return <></>;
        }

        return (
          <Link
            to={domNode.attribs.href}
            target={isExternal ? '_blank' : undefined}
            isLinkStyle
          >
            {domNode.children[0].data}
          </Link>
        );
      }

      return null;
    },
  });
};
