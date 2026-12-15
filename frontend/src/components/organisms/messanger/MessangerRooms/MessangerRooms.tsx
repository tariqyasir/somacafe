import { useState } from 'react';

import classNames from 'classnames';
import cntl from 'cntl';
import { useRouter } from 'next/router';
import CustomScroll from 'react-custom-scroll';

import IconBack from '@/assets/icons/back-arrow.svg';
import { Button } from '@/components/atoms/buttons/Button';
import { Spinner } from '@/components/atoms/common/Spinner';
import { SearchInput } from '@/components/atoms/forms/Input/SearchInput';
import { MessangerHead } from '@/components/molecules/messanger/MessangerHead';
import { MessangerRoom } from '@/components/molecules/messanger/MessangerRoom';
import { useRoomActions, useRooms } from '@/query/useMessages';
import paths from '@/utils/constants/paths.constants';
import { RoomTypes } from '@/utils/constants/types/room.types';

export type MessangerRoomsProps = {
  className?: string;
  data?: RoomTypes[];
  isLoading?: boolean;
  onHideRoom?: (id: string) => void;
  isModal?: boolean;
  onClickRoom?: (id: string) => void;
};

const rootStyles = cntl`
  messanger-rooms
`;

export const MessangerRooms = ({
  className,
  data,
  isLoading,
  onHideRoom,
  isModal,
  onClickRoom,
}: MessangerRoomsProps) => {
  const { query } = useRouter();
  const [focused, setFocused] = useState(false);
  const [search, setSearch] = useState('');
  const [searchData, setSearchData] = useState<any>([]);

  if (isLoading) {
    return <Spinner className={className} />;
  }

  return (
    <div className={classNames(rootStyles, className)}>
      {!isModal && (
        <>
          <MessangerHead />
          <div className="flex items-center space-x-8">
            {focused && (
              <Button
                iconAfter={<IconBack />}
                size="sm"
                onClick={() => {
                  setFocused(false);
                  setSearchData([]);
                  setSearch('');
                }}
              />
            )}
            <SearchInput
              className="w-full"
              placeholder="Search for people and groups"
              value={search}
              onSearch={(value) => {
                if (value) {
                  const results = data
                    ? data.filter(
                        (item) =>
                          item.topicUsername &&
                          item.topicUsername
                            .toLowerCase()
                            .includes(value.toLowerCase())
                      )
                    : [];
                  setSearchData(results);
                } else {
                  setSearchData([]);
                }

                setSearch(value);
              }}
              onFocus={() => {
                setFocused(true);
              }}
            />
          </div>
        </>
      )}

      <CustomScroll className="pt-16" allowOuterScroll>
        {focused ? (
          <>
            {searchData.length !== 0 ? (
              <div
                className={classNames({
                  'h-[calc(var(--app-height)-220px)] lg:h-[calc(var(--app-height)-174px)]':
                    !isModal,
                })}
              >
                {searchData?.map((item: any) => (
                  <MessangerRoom
                    key={item.id}
                    title={item.topic || item.topicUsername}
                    subtitle={item.lastMessage}
                    updatedAt={item.updatedAt}
                    image={item.image}
                    placeholder={item.topic ? `@${item.topicUsername}` : ''}
                    id={item.id}
                    isActive={query.room_id === item.id}
                    isPublic={item.isPublic}
                    onHideRoom={onHideRoom}
                    unreadCount={item.unreadCount}
                    onClick={onClickRoom}
                  />
                ))}
              </div>
            ) : (
              <div>
                {search ? (
                  <div className="space-y-16 mt-24">
                    <div className="text-xl font-bold">
                      No results for {search}
                    </div>
                    <div>
                      The term you entered did not bring up any results.
                      Currently only people and groups are searchable.
                    </div>
                    <Button isAuto to={paths.messageSearch}>
                      New message
                    </Button>
                  </div>
                ) : (
                  <div className="text-center mt-24 font-bold text-xl">
                    Try search for people and groups
                  </div>
                )}
              </div>
            )}
          </>
        ) : (
          <div
            className={classNames({
              'h-[calc(var(--app-height)-220px)] lg:h-[calc(var(--app-height)-190px)]':
                !isModal,
            })}
          >
            {data?.map((item) => (
              <MessangerRoom
                key={item.id}
                title={item.topic || item.topicUsername}
                subtitle={item.lastMessage}
                updatedAt={item.updatedAt}
                image={item.image}
                placeholder={item.topic ? `@${item.topicUsername}` : ''}
                id={item.id}
                isActive={query.room_id === item.id}
                isPublic={item.isPublic}
                onHideRoom={onHideRoom}
                unreadCount={item.unreadCount}
                onClick={onClickRoom}
              />
            ))}
          </div>
        )}
      </CustomScroll>
    </div>
  );
};

export const MessangerRoomsQuery = ({
  className,
  ...rest
}: MessangerRoomsProps) => {
  const { data: dataRooms, isLoading } = useRooms();
  const { hideRoom } = useRoomActions();
  return (
    <MessangerRooms
      className={className}
      data={dataRooms?.data}
      isLoading={isLoading}
      onHideRoom={hideRoom.mutate}
      {...rest}
    />
  );
};
