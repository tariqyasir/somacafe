import classNames from 'classnames';
import parse from 'html-react-parser';

import { Link } from '@/components/atoms/common/Link';

import paths from '../constants/paths.constants';

export const parseHTMLMessages = (string: string, active: boolean) => {
  if (!string) return null;

  // eslint-disable-next-line no-control-regex
  return parse(string.replace(/\u0001/g, '<br />'), {
    replace: (domNode: any) => {
      if (domNode.type === 'text') {
        return (
          <span>
            {domNode.data.split(' ').map((item: any, index: number) => {
              if (item.includes('gif')) {
                return (
                  <div
                    key={index}
                    className="w-[150px] h-[150px] flex items-center justify-center"
                  >
                    <img
                      className="max-h-full max-w-full object-contain rounded-[8px]"
                      src={item}
                      alt="gif"
                    />
                  </div>
                );
              }
              if (item.startsWith('http')) {
                return (
                  <>
                    <Link
                      to={item}
                      target="_blank"
                      className={classNames(
                        'underline break-all',
                        active ? 'text-white' : 'text-main'
                      )}
                    >
                      {item}
                    </Link>{' '}
                  </>
                );
              }
              if (item.startsWith('#')) {
                return (
                  <>
                    <Link
                      to={paths.searchLatest(item)}
                      className={classNames(
                        'underline',
                        active ? 'text-white' : 'text-main'
                      )}
                    >
                      {item}
                    </Link>{' '}
                  </>
                );
              }
              if (item.startsWith('@')) {
                return (
                  <>
                    <Link
                      to={paths.user(item.replace('@', ''))}
                      className={classNames(
                        'underline',
                        active ? 'text-white' : 'text-main'
                      )}
                    >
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
        const isExternal = !domNode.attribs.href.includes(
          window.location.hostname
        );

        return (
          <Link
            to={domNode.attribs.href}
            target={isExternal ? '_blank' : undefined}
            className={classNames(
              'underline',
              active ? 'text-white' : 'text-main'
            )}
          >
            {domNode.children[0].data}
          </Link>
        );
      }

      return null;
    },
  });
};
