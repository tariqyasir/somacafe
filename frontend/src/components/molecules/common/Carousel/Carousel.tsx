/* eslint-disable no-param-reassign */
import React, { ReactNode, useEffect, useState, createRef } from 'react';

import classNames from 'classnames';
import { useSwipeable } from 'react-swipeable';

import IconArrowDown from '@/assets/icons/arrow-down.svg';
import { ButtonIcon } from '@/components/atoms/buttons/ButtonIcon';

export type CarouselItemProps = {
  children: ReactNode | string;
  width?: string;
};

const CarouselItem = ({ children, width = '100%' }: CarouselItemProps) => {
  return (
    <div className="inline-flex justify-center items-center" style={{ width }}>
      {children}
    </div>
  );
};

export type CarouselProps = {
  children: ReactNode | string;
  isAutoplay?: boolean;
  className?: string;
  index?: number;
  onClose?: () => void;
};

const Carousel = ({
  children,
  isAutoplay,
  className,
  index,
  onClose,
}: CarouselProps) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const refsArray: any = [];

  const updateIndex = (newIndex: any) => {
    if (newIndex < 0) {
      newIndex = React.Children.count(children) - 1;
    } else if (newIndex >= React.Children.count(children)) {
      newIndex = 0;
    }

    setActiveIndex(newIndex);
  };

  useEffect(() => {
    if (index) {
      setActiveIndex(index);
    }
  }, [index]);

  useEffect(() => {
    let interval: any = null;

    if (isAutoplay) {
      interval = setInterval(() => {
        if (!paused) {
          updateIndex(activeIndex + 1);
        }
      }, 3000);
    }

    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAutoplay]);

  const handlers = useSwipeable({
    onSwipedLeft: () => updateIndex(activeIndex + 1),
    onSwipedRight: () => updateIndex(activeIndex - 1),
  });

  return (
    <div
      {...handlers}
      className={classNames(className, 'overflow-hidden w-full')}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        className="whitespace-nowrap transition duration-500 h-[var(--app-height)]"
        style={{
          transform: `translateX(-${activeIndex * 100}%)`,
        }}
      >
        {React.Children.map(children, (child: any) => {
          const ref = createRef();
          refsArray.push(ref);

          return (
            <div
              onClick={onClose}
              className={classNames(
                'inline-flex align-middle items-center justify-center w-full h-full',
                { 'cursor-zoom-out': !!onClose }
              )}
            >
              {React.cloneElement(child, {
                ref,
                className: classNames(
                  'max-w-full max-h-[var(--app-height)] select-none'
                ),
              })}
            </div>
          );
        })}
      </div>
      <div className="flex justify-between absolute top-0 left-0 w-full h-full pointer-events-none items-center px-[8px]">
        <ButtonIcon
          className="pointer-events-auto"
          onClick={() => {
            updateIndex(activeIndex - 1);
          }}
          iconClassName="rotate-90"
          icon={<IconArrowDown />}
        />

        <ButtonIcon
          className="pointer-events-auto"
          onClick={() => {
            updateIndex(activeIndex + 1);
          }}
          iconClassName="-rotate-90"
          icon={<IconArrowDown />}
        />
      </div>
    </div>
  );
};

export { CarouselItem, Carousel };
