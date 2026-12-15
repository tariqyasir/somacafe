import { ReactNode } from 'react';

import classNames from 'classnames';
import cntl from 'cntl';
import isEmpty from 'lodash/isEmpty';

import { useEmoji } from '@/query/useEmoji';

import { EmojiItem } from '../EmojiItem';

export type EmojiListProps = {
  className?: string;
  children?: string | ReactNode;
};

const rootStyles = cntl`
  emoji-list
`;

export const EmojiList = ({ className }: EmojiListProps) => {
  const { data } = useEmoji();
  const limit = data ? 5 - Object.keys(data).length : 0;

  if (!data || isEmpty(data)) return null;

  return (
    <div className={classNames(rootStyles, className)}>
      <div className="text-[18px] font-bold mb-[8px]">Your emojis</div>
      <div className="mb-[16px]">
        {limit
          ? `You can add ${limit} more emoji`
          : `Please upgrade your plan to add more emojis!`}
      </div>
      <div className="flex flex-wrap space-x-[16px]">
        {Object.keys(data).map((key) => (
          <EmojiItem
            key={key}
            char={data[key].char}
            name={data[key].keywords}
            className="w-[75px] h-[75px] relative bg-white dark:bg-dark rounded-[15px] pt-[16px]"
          />
        ))}
      </div>
    </div>
  );
};
