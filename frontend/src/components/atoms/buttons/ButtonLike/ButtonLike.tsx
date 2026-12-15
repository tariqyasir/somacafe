import React, { useEffect, useState } from 'react';

import classNames from 'classnames';
import cntl from 'cntl';

import { kFormatter } from '@/utils/helpers/kFormatter';
import { stopPrevent } from '@/utils/helpers/preventClick';

export type ButtonLikeProps = {
  className?: string;

  count?: number | string;
  onClick?: () => void;
  isLiked?: boolean;
};

const rootStyles = cntl`
  button-icon
  cursor-pointer
  group
  flex
  items-center
  justify-center
  py-[16px]
  w-full
`;

const circleStyles = cntl`
  w-[34px]
  h-[34px]
  transition
  flex
  items-center
  duration-300
  justify-center
  rounded-full
`;

export const ButtonLike = ({
  className,
  count = 0,
  onClick,
  isLiked = false,
}: ButtonLikeProps) => {
  const [liked, setLiked] = useState<any>(isLiked);
  const [countState, setCountState] = useState<any>(count);

  useEffect(() => {
    setLiked(isLiked);
    setCountState(count);
  }, [isLiked, count]);

  return (
    <div
      className={classNames(rootStyles, className)}
      onClick={(e) => {
        stopPrevent(e, onClick);

        if (liked) {
          setLiked(false);
          setCountState(countState - 1);
        } else {
          setLiked(true);
          setCountState(countState + 1);
        }
      }}
    >
      <div
        className={classNames(
          circleStyles,
          liked
            ? 'lg:group-hover:bg-rose/30'
            : 'lg:group-hover:bg-white-50 lg:dark:group-hover:bg-dark-50'
        )}
      >
        <svg
          className={classNames(
            'w-[20px] h-[20px] fill-current',
            liked ? 'text-rose' : 'text-primary'
          )}
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            className={classNames('transition origin-center duration-300', {
              'scale-0': liked,
            })}
            d="M12 21.638h-.014C9.403 21.59 1.95 14.856 1.95 8.478c0-3.064 2.525-5.754 5.403-5.754 2.29 0 3.83 1.58 4.646 2.73.814-1.148 2.354-2.73 4.645-2.73 2.88 0 5.404 2.69 5.404 5.755 0 6.376-7.454 13.11-10.037 13.157H12zM7.354 4.225c-2.08 0-3.903 1.988-3.903 4.255 0 5.74 7.034 11.596 8.55 11.658 1.518-.062 8.55-5.917 8.55-11.658 0-2.267-1.823-4.255-3.903-4.255-2.528 0-3.94 2.936-3.952 2.965-.23.562-1.156.562-1.387 0-.014-.03-1.425-2.965-3.954-2.965z"
          ></path>
          <path
            className={classNames('transition origin-center duration-300', {
              'scale-0': !liked,
            })}
            d="M12 21.638h-.014C9.403 21.59 1.95 14.856 1.95 8.478c0-3.064 2.525-5.754 5.403-5.754 2.29 0 3.83 1.58 4.646 2.73.814-1.148 2.354-2.73 4.645-2.73 2.88 0 5.404 2.69 5.404 5.755 0 6.376-7.454 13.11-10.037 13.157H12z"
          ></path>
        </svg>
      </div>

      {count !== undefined && (
        <div
          className={classNames('ml-8 transition text-[14px] duration-300', {
            'text-rose': liked,
          })}
        >
          {kFormatter(countState)}
        </div>
      )}
    </div>
  );
};
