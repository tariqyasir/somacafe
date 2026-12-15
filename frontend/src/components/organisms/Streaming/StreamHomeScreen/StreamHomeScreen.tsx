import { useEffect, useState } from 'react';

import classNames from 'classnames';
import cntl from 'cntl';
import { useQuery } from 'react-query';

import IconLiveStreming from '@/assets/icons/livestreaming.svg';
import { Button } from '@/components/atoms/buttons/Button';
import { Spinner } from '@/components/atoms/common/Spinner';
import { Title } from '@/components/atoms/common/Title';
import { BlockStreams } from '@/components/molecules/blocks/BlockStreams';
import config from '@/utils/constants/config.constants';

import streamApi from '../../../../service/stream';

export type StreamHomeScreenProps = {
  className?: string;
};

const rootStyles = cntl`
  stream-home-screen
  relative
  w-full
`;

export const StreamHomeScreen = ({ className }: StreamHomeScreenProps) => {
  const [liveStreamsCount, setLiveStreamsCount] = useState(0);
  const [liveStreamsPage, setLiveStreamsPage] = useState(1);

  const pagesCount = liveStreamsCount
    ? liveStreamsCount / config.liveStreamsLimitDefault
    : 1;
  const hasNextPage = liveStreamsPage < pagesCount;
  const hasPreviousPage = liveStreamsPage > 1;
  const shouldShowPagination = hasNextPage || hasPreviousPage;

  const handleNextPageClick = () => {
    setLiveStreamsPage((current) => current + 1);
  };
  const handlePreviousPageClick = () => {
    setLiveStreamsPage((current) => current - 1);
  };

  const { isSuccess: isSuccessLiveStreamsCount, data: liveStreamsCountData } =
    useQuery({
      queryKey: ['liveStreamsCount', liveStreamsPage],
      queryFn: () => streamApi.getLiveStreamsCount(),
      keepPreviousData: true,
    });

  const {
    isLoading: isLoadingLiveStreams,
    isSuccess: isSuccessLiveStreams,
    data: liveStreamsData,
  } = useQuery({
    queryKey: ['liveStreams', liveStreamsPage],
    queryFn: () => streamApi.getLiveStreams(liveStreamsPage),
    keepPreviousData: true,
  });

  useEffect(() => {
    if (isSuccessLiveStreamsCount) {
      setLiveStreamsCount(liveStreamsCountData);
    }
  }, [liveStreamsCountData]);

  return (
    <div className={classNames(rootStyles, className)}>
      <div className="flex flex-row items-center gap-16">
        <Title className="mt-24 mb-24 text-xl" icon={<IconLiveStreming />}>
          All Live Streams
        </Title>

        {isSuccessLiveStreamsCount && shouldShowPagination && (
          <div className="flex items-center gap-8">
            <Button
              size="sm"
              isDisabled={!hasPreviousPage}
              onClick={handlePreviousPageClick}
            >
              Prev
            </Button>

            <Button
              size="sm"
              isDisabled={!hasNextPage}
              onClick={handleNextPageClick}
            >
              Next
            </Button>
          </div>
        )}
      </div>

      {isSuccessLiveStreams && liveStreamsData.length > 0 && (
        <BlockStreams streams={liveStreamsData} />
      )}

      {isSuccessLiveStreams && liveStreamsData.length < 1 && (
        <div>{`There are no live streams now`}</div>
      )}

      {isLoadingLiveStreams && <Spinner />}
    </div>
  );
};
