import { useState, useEffect } from 'react';

import classNames from 'classnames';
import cntl from 'cntl';
import { formatDistanceToNow, isAfter } from 'date-fns';

import { Button } from '@/components/atoms/buttons/Button';
import { PollOptions } from '@/utils/constants/types/post.types';
import { numberWithCommas } from '@/utils/helpers/numberWithCommas';
import { pluralize } from '@/utils/helpers/pluralize';
import { stopPrevent } from '@/utils/helpers/preventClick';

export type PostPollProps = {
  className?: string;
  isExpired: boolean;
  isVoted: boolean;
  expireAt: string;
  options: PollOptions[];
  onVote: (id: number) => void;
};

const rootStyles = cntl`
  post-poll
`;

export const PostPoll = ({
  className,
  isExpired,
  isVoted,
  expireAt,
  options,
  onVote,
}: PostPollProps) => {
  const [total, setTotal] = useState<number>(0);
  const [left, setLeft] = useState('');
  const [expired, setExpired] = useState(isExpired);
  const [voted, setVoted] = useState(isVoted);
  const [optionsState, setOptionsState] = useState(options);

  useEffect(() => {
    if (optionsState) {
      const sum = optionsState.reduce((accumulator, object) => {
        return accumulator + object.votes;
      }, 0);

      setTotal(sum);
    }
  }, [optionsState]);

  useEffect(() => {
    let timer: any = null;

    const expireDate = new Date(expireAt);

    function updateFunction() {
      const currentDate = new Date();
      const after = isAfter(expireDate, currentDate);

      if (after) {
        setLeft(
          `${formatDistanceToNow(expireDate, {
            includeSeconds: true,
          })} left`
        );
      } else {
        setExpired(true);
        clearInterval(timer);
      }
    }

    timer = setInterval(updateFunction, 5000);
    updateFunction();

    return () => {
      clearInterval(timer);
    };
  }, [expireAt]);

  function handleClick(id: number) {
    onVote(id);
    setOptionsState(
      optionsState.map((item) => {
        if (item.id === id) {
          return {
            ...item,
            votes: item.votes + 1,
          };
        }

        return item;
      })
    );
    setVoted(true);
  }

  function getPercentage(votes: number, count: number) {
    if (count === 0) {
      return 0;
    }

    return Math.round((votes / count) * 100);
  }

  return (
    <div className={classNames(rootStyles, className)}>
      <div className="space-y-[8px]">
        {optionsState.map((option) => {
          const percentage = getPercentage(option.votes, total);

          if (voted || expired) {
            return (
              <div
                className="h-[36px] px-[16px] flex items-center relative bg-gray-200/20 dark:bg-dark-lighten/20 rounded-full overflow-hidden"
                key={option.id}
              >
                <div
                  className="absolute top-0 left-0 h-full bg-gray-200 dark:bg-dark-lighten"
                  style={{
                    width: `${percentage}%`,
                  }}
                />
                <div className="flex justify-between relative w-full">
                  <div>{option.option}</div>
                  <div>{percentage}%</div>
                </div>
              </div>
            );
          }
          return (
            <Button
              onClick={(e) => {
                stopPrevent(e);
                handleClick(option.id);
              }}
              size="sm"
              key={option.id}
            >
              {option.option}
            </Button>
          );
        })}
      </div>
      <div className="text-sm mt-[8px]">
        {expired && <span>Total: </span>}
        <span>
          {numberWithCommas(total)} {pluralize(total, 'vote')}
        </span>{' '}
        <span> - {!expired ? left : 'voting ended'}</span>
      </div>
    </div>
  );
};
