import { useRef } from 'react';

import { Spinner } from '@/components/atoms/common/Spinner';

import useIntersectionObserver from './useIntersectionObserver';

export const useInfiniteComponent = (
  fetcher: any,
  hasNext: boolean | undefined,
  isFetchingNextPage?: boolean
) => {
  const loadMoreButtonRef = useRef(null);

  useIntersectionObserver({
    target: loadMoreButtonRef,
    onIntersect: fetcher,
    enabled: !!hasNext || !fetcher,
  });

  // eslint-disable-next-line react/display-name
  return () =>
    hasNext ? (
      <div className="p-16" onClick={fetcher}>
        <Spinner />
        {!isFetchingNextPage && <div ref={loadMoreButtonRef} />}
      </div>
    ) : null;
};
