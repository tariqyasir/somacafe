import { useState, useEffect } from 'react';

import classNames from 'classnames';
import { debounce } from 'lodash';

import IconToTop from '@/assets/icons/arrow-down.svg';
import { Button } from '@/components/atoms/buttons/Button';
import { pluralize } from '@/utils/helpers/pluralize';

export type PostNewPostsProps = {
  count?: number;
};

export const PostNewPosts = ({ count }: PostNewPostsProps) => {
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
      className={classNames(
        'fixed top-[90px] left-0 right-0 mx-auto w-[300px] text-center z-10 transition-opacity',
        {
          'opacity-0 pointer-events-none': !showButton,
        }
      )}
    >
      <Button
        onClick={scrollToTop}
        iconClassName="rotate-180"
        iconAfter={<IconToTop />}
      >
        You have {count} new {pluralize(count, 'post')}
      </Button>
    </div>
  );
};
