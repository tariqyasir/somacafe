import { useState, useEffect } from 'react';

import clsx from 'classnames';
import debounce from 'lodash/debounce';

import IconArrow from '@/assets/icons/arrow-down.svg';

export type Props = {
  className?: string;
};

export const BackToTop = ({ className }: Props) => {
  const [showButton, setShowButton] = useState(false);

  // Handle scroll with debounce (performance)
  const scrollHandler = debounce(() => {
    if (window.pageYOffset > 100) {
      setShowButton(true);
    } else {
      setShowButton(false);
    }
  }, 500);

  // Scroll to top function
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  // Add/remove event listener
  useEffect(() => {
    window.addEventListener('scroll', scrollHandler);

    return () => {
      window.removeEventListener('scroll', scrollHandler);
    };
  }, [scrollHandler]);

  return (
    <div
      style={{ marginBottom: 'env(safe-area-inset-bottom)' }}
      onClick={scrollToTop}
      className={clsx(
        className,
        {
          'opacity-0 pointer-events-none': !showButton,
        },
        'flex items-center justify-center text-center bg-primary cursor-pointer w-32 h-32 rounded-full transition'
      )}
    >
      <IconArrow className="fill-current text-white w-12 h-12 rotate-180" />
    </div>
  );
};
