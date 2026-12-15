import clsx from 'classnames';
import { useTheme } from 'next-themes';

import IconDarkLight from '@/assets/icons/dark-light.svg';

export type Props = {
  className?: string;
};
export const ThemeToggler = ({ className }: Props) => {
  const { theme, setTheme } = useTheme();

  function toggleTheme() {
    setTheme(theme === 'light' ? 'dark' : 'light');
  }
  return (
    <div
      className={clsx(
        className,
        'text-center cursor-pointer flex py-[4px] rounded-full'
      )}
      onClick={(e) => {
        e.preventDefault();
        toggleTheme();
      }}
    >
      <IconDarkLight className="block fill-current text-dark dark:text-white lg:w-32 lg:h-32 w-32 h-32" />
    </div>
  );
};

export default ThemeToggler;
