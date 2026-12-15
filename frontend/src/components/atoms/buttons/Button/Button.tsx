import React, { JSXElementConstructor, ReactElement, ReactNode } from 'react';

import classNames from 'classnames';
import cntl from 'cntl';

import { Link } from '@/components/atoms/common/Link';

export type Props = {
  children?: string | ReactNode;
  onClick?: (event: any) => void;
  className?: string;
  iconClassName?: string;
  to?: string;
  isAuto?: boolean;
  isLoading?: boolean;
  isUppercase?: boolean;
  iconAfter?: ReactElement<any, string | JSXElementConstructor<any>>;
  iconBefore?: ReactElement<any, string | JSXElementConstructor<any>>;
  type?: 'button' | 'submit' | 'reset' | undefined;
  size?: 'xs' | 'sm' | 'lg';
  isDisabled?: boolean;
  category?:
    | 'primary'
    | 'secondary'
    | 'tertiary'
    | 'delete'
    | 'link'
    | 'tertiaryactive'
    | 'posticon'
    | 'dropdownbutton'
    | 'settingsbutton'
    | 'settingsbuttonactive'
    | 'streaminghomebutton'
    | 'startforfree'
    | 'newlogin'
    | 'loginmenulink'
    | 'burgerlink'
    | 'startstreamingnow'
    | 'logintermsdropdown'
    | 'modalcancelbutton'
    | 'newprimary'
    | 'streaminghomebuttonactive';
};

const rootStyles = cntl`
  px-16
  inline-flex
  items-center
  no-underline
  leading-3
  text-left
  font-bold
  transition-colors
`;

const iconStyles = cntl`
  fill-current
  w-[18px]
  h-[18px]
`;

export const Button = ({
  children,
  onClick,
  className,
  to,
  isAuto,
  isLoading,
  iconAfter,
  iconClassName,
  iconBefore,
  type,
  isUppercase,
  size = 'lg',
  isDisabled,
  category = 'primary',
}: Props) => {
  const Root = to ? Link : 'button';

  return (
    <Root
      className={classNames(
        className,
        rootStyles,
        {
          uppercase: isUppercase,
          'h-[40px] px-16': size === 'lg',
          'h-[32px] px-12 text-sm': size === 'sm',
          'h-[24px] px-8 text-xs': size === 'xs',

          // Categories
          'bg-primary lg:hover:bg-primary-darken rounded-full  justify-center text-white':
            category === 'primary',
          'bg-primary lg:hover:bg-primary-darken rounded-[5px]  justify-center text-white uppercase':
            category === 'newprimary',
          'bg-dark lg:hover:bg-dark-lighten rounded-full justify-center text-white':
            category === 'secondary',
          'bg-red lg:hover:bg-dark-lighten rounded-full justify-center text-white':
            category === 'delete',
          'font-thin lg:hover:underline lg:hover:decoration-primary decoration-primary lg:hover:text-primary text-dark dark:text-white lg:hover:dark:text-primary  justify-center':
            category === 'link',
          'text-dark dark:text-white underline bg-white decoration-1 h-[45px] px-16 items-center justify-center lg:hover:text-dark lg:hover:dark:text-white dark:bg-dark lg:hover:bg-gray-100 dark:lg:hover:bg-black-lighten cursor-pointer transition-colors':
            category === 'tertiary',
          'underline decoration-1  border-b-2 justify-center border-b-primary h-[45px] px-16 items-center text-primary dark:text-white dark:bg-black-lighten bg-gray-100 cursor-pointer transition-colors':
            category === 'tertiaryactive',
          'h-[45px] px-16 items-center transition-colors':
            category === 'posticon',
          'flex cursor-pointer py-8 px-16 lg:hover:bg-primary-20 text-dark dark:text-white':
            category === 'dropdownbutton',
          'flex cursor-pointer py-8 px-16 text-dark dark:text-white hover:dark:bg-black-lighten  hover:bg-gray-100':
            category === 'settingsbutton',
          'flex cursor-pointer py-8 px-16  text-dark dark:text-white dark:bg-black-lighten bg-gray-100':
            category === 'settingsbuttonactive',

          'flex cursor-pointer lg:h-[80px] lg:w-[250px] w-[200px] p-[24px] rounded-2xl dark:text-white hover:text-white text-primary dark:bg-primary bg-gray-100 hover:bg-primary dark:hover:bg-dark shadow-lg dark:shadow-dark shadow-bg-white-darken-2 space-x-16':
            category === 'streaminghomebutton',
          'flex cursor-pointer lg:h-[80px] lg:w-auto p-[24px] w-[160px] rounded-2xl text-white bg-primary shadow-lg dark:shadow-dark shadow-grey space-x-16':
            category === 'streaminghomebuttonactive',
          ' lg:hover:bg-primary lg:hover:text-white justify-center text-primary dark:text-white rounded-[5px] border-4 border-primary':
            category === 'startforfree',
          ' lg:hover:bg-primary lg:hover:text-white bg-[#1E4258] justify-center text-white rounded-[5px] border-4 border-[#1E4258] lg:hover:border-primary':
            category === 'modalcancelbutton',
          ' lg:hover:bg-primary lg:hover:text-white justify-center text-white dark:text-white rounded-[5px] bg-[#1E4258]':
            category === 'newlogin',
          ' lg:hover:bg-dark lg:hover:text-white justify-center text-white dark:text-white rounded-[5px] bg-[#1E4258]':
            category === 'startstreamingnow',
          '   justify-center text-dark dark:text-white rounded-[5px]l lg:hover:text-primary':
            category === 'loginmenulink',
          '   justify-start text-dark rounded-[5px] lg:hover:text-primary':
            category === 'logintermsdropdown',
          ' lg:hover:decoration-primary decoration-primary lg:hover:text-primary text-dark dark:text-white lg:hover:dark:text-primary  justify-end':
            category === 'burgerlink',
          // Disabled/Loading
          '!bg-white-darken !text-white-darken-2 dark:!bg-black-lighten':
            isLoading,
          'pointer-events-none':
            isLoading ||
            isDisabled ||
            category === 'tertiaryactive' ||
            category === 'settingsbuttonactive',
          'opacity-50': isDisabled,
        },
        !isAuto && children && 'w-full'
      )}
      onClick={onClick}
      to={to}
      type={type}
      disabled={isDisabled}
    >
      {iconBefore &&
        !isLoading &&
        React.cloneElement(iconBefore, {
          className: classNames(
            iconStyles,
            {
              'text-primary': category !== 'primary',
              '!text-white':
                category === 'primary' ||
                category === 'streaminghomebuttonactive',
            },
            children && 'mr-8'
          ),
        })}
      {isLoading ? 'Loading...' : children}
      {iconAfter &&
        !isLoading &&
        React.cloneElement(iconAfter, {
          className: classNames(
            iconStyles,
            {
              'text-white': category === 'primary',
              'text-primary': category !== 'primary',
            },
            children && 'ml-8',
            iconClassName
          ),
        })}
    </Root>
  );
};

export default Button;
