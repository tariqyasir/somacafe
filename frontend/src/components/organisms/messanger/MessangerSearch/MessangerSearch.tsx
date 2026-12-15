import { useState } from 'react';

import classNames from 'classnames';
import cntl from 'cntl';

import { Button } from '@/components/atoms/buttons/Button';
import { Input } from '@/components/atoms/forms/Input';
import { SearchInput } from '@/components/atoms/forms/Input/SearchInput';
import { MessangerRoom } from '@/components/molecules/messanger/MessangerRoom';
import { MessangerSearchChip } from '@/components/molecules/messanger/MessangerSearchChip';
import { SearchTypes } from '@/utils/constants/types/search.types';

export type MessangerSearchProps = {
  className?: string;
  onSearch: (value: string) => void;
  data: SearchTypes[];
  onCreate: (value: any) => void;
  isUsersAdding?: boolean;
};

const rootStyles = cntl`
  messanger-search
  space-y-[24px]
`;

export const MessangerSearch = ({
  className,
  onSearch,
  data,
  onCreate,
  isUsersAdding,
}: MessangerSearchProps) => {
  const [chips, setChips] = useState<SearchTypes[]>([]);
  const [roomName, setRoomName] = useState('');

  function addChip(value: SearchTypes) {
    const currentChips = [...chips];
    currentChips.push(value);

    setChips(currentChips);
  }

  function removeChip(id: string) {
    const currentChips = chips.filter((item) => item.id !== id);

    setChips(currentChips);
  }

  function toggleChip(value: SearchTypes) {
    const isActive = chips.some((el) => el.id === value.id);

    if (isActive) {
      removeChip(value.id);
    } else {
      addChip(value);
    }
  }

  return (
    <div className={classNames(rootStyles, className)}>
      <Button
        isDisabled={
          chips.length === 0 ||
          (chips.length > 1 && roomName === '' && !isUsersAdding)
        }
        onClick={() => {
          const userIds = chips.map((item) => item.id);
          if (onCreate && userIds.length > 0) {
            onCreate({
              userIds,
              roomName,
            });
          }
        }}
      >
        {isUsersAdding ? 'Add' : 'Next'}
      </Button>
      {!isUsersAdding && chips.length > 1 && (
        <Input
          placeholder="Type room name"
          id="room-name"
          value={roomName}
          onChange={(e: any) => {
            setRoomName(e.target.value);
          }}
        />
      )}
      <SearchInput
        onSearch={onSearch}
        placeholder="Search people"
        isFocusOnRender
      />

      {chips.length > 0 && (
        <div className="flex flex-wrap border-b border-b-gray-200">
          {chips.map((item: SearchTypes) => (
            <div
              key={item.id}
              className="w-1/2 odd:pr-[8px] even:pl-[8px] pb-[16px]"
            >
              <MessangerSearchChip
                image={item.ava_src}
                onRemove={() => removeChip(item.id)}
                name={item.username}
                className="w-full"
              />
            </div>
          ))}
        </div>
      )}

      {data && data.length !== 0 ? (
        <div className="space-y-[4px]">
          {data.map((item: SearchTypes) => (
            <MessangerRoom
              key={item.id}
              title={item.username}
              subtitle={item.displayName}
              image={item.ava_src}
              id={item.id}
              isActive={chips.some((el) => el.id === item.id)}
              onClick={() => {
                toggleChip(item);
              }}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-[24px] text-lg font-bold">
          Search for users
        </div>
      )}
    </div>
  );
};
