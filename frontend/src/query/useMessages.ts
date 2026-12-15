import { useState } from 'react';

import { useRouter } from 'next/router';
import {
  useMutation,
  useQuery,
  useInfiniteQuery,
  useQueryClient,
} from 'react-query';
import { toast } from 'react-toastify';

import API from '@/service/api';
import paths from '@/utils/constants/paths.constants';
import { RoomTypes } from '@/utils/constants/types/room.types';

export const useRoom = (id?: string, options?: any) => {
  const { query } = useRouter();
  const client = useQueryClient();
  const i = id || query?.room_id;

  return useQuery(
    ['room', i],
    () =>
      API.get(`/messaging/v1/room/${i}`).then((response) => {
        return {
          title: response.data.title,
          user: response.data.user,
          users: response.data.users,
          id: i as string,
          isGroup: response.data.users.length > 1,
        };
      }),
    {
      enabled: !!i,
      onSuccess: () => {
        client.invalidateQueries('room-list');
      },
      ...options,
    }
  );
};

export const useRoomActions = () => {
  const client = useQueryClient();
  const { replace } = useRouter();
  const addUsers = useMutation(
    (data: any) => {
      const promises = [] as any;

      data.users.forEach((user: string) => {
        promises.push(
          API.post(`/messaging/v1/admin/add/user`, {
            roomHash: data.roomId,
            usr: user,
          })
        );
      });
      return Promise.all(promises);
    },
    {
      onSuccess: (data: any) => {
        if (data.some((response: any) => !response.data.message)) {
          toast('Some users already added', { type: 'error' });
        }
        client.invalidateQueries('room');
        client.invalidateQueries('room-list');
      },
    }
  );

  const removeUser = useMutation(
    (data: any) =>
      API.delete(
        `/messaging/v1/admin/remove/user?roomHash=${data.roomId}&usr=${data.userId}`
      ),
    {
      onSuccess: () => {
        client.invalidateQueries('room');
      },
    }
  );

  const hideRoom = useMutation(
    (roomId?: string) =>
      API.delete(`/messaging/v1/user/room/hide?roomHash=${roomId}`),
    {
      onSuccess: () => {
        replace(paths.messages);
      },
    }
  );

  const updateRoom = useMutation(
    (data: any) =>
      API.put(`/messaging/v1/rename/room/${data.roomId}`, {
        name: data.name,
      }),
    {
      onSuccess: () => {
        client.invalidateQueries('room-list');
      },
    }
  );

  return { addUsers, removeUser, hideRoom, updateRoom };
};

export const useRooms = (options?: any) => {
  const { isReady, query } = useRouter();

  return useQuery(
    'room-list',
    () =>
      API.get(`/messaging/v1/room/list`)
        .then((response) => response.data.filter((item: any) => !item.hidden))
        .then((data) => {
          return {
            data,
            currentRoom: data.find(
              (room: RoomTypes) => room.id === query.room_id
            ),
          };
        }),
    {
      refetchInterval: 10000,
      enabled: isReady,
      ...options,
    }
  );
};

export const useSearch = () => {
  const [query, setQuery] = useState('');

  const handleSearch = (value: string) => setQuery(value);
  const rq = useQuery(
    ['search', query],
    () =>
      API.get(`/messaging/v1/search?q=${query}`).then(
        (response) => response.data.message
      ),
    {
      enabled: !!query,
    }
  );
  return {
    data: rq.data,
    handleSearch,
  };
};

export const useMessages = (roomId?: string, options?: any) => {
  const { query, push } = useRouter();

  const id = roomId || query?.room_id;

  const postMessage = useMutation((message: string) => {
    return API.post(`/messaging/v1/send/${id}`, { msg: message });
  });

  const editMessage = useMutation((values: { id: string; message: string }) => {
    return API.post(`/messaging/v1/msg/edit?id=${values.id}`, {
      message: values.message,
    });
  });

  const removeMessage = useMutation((messageId) => {
    return API.delete(`/messaging/v1/msg/delete?id=${messageId}`);
  });

  const createRoom = useMutation(
    (values: any) => {
      return API.post(`/messaging/v1/room/add`, {
        roomName: values.roomName || null,
        users: values.userIds,
      });
    },
    {
      onSuccess: (response: any) => {
        push(paths.message(response.data.id));
      },
    }
  );

  const rq = useInfiniteQuery(
    ['messages', id],
    ({ pageParam = 1 }) =>
      API.get(`/messaging/v1/read/${id}?page=${pageParam}`).then((response) => {
        return {
          prevCursor: pageParam + 1,
          data: response.data,
        };
      }),
    {
      enabled: !!id,
      refetchInterval: 1000,
      getPreviousPageParam: (prevPage) =>
        prevPage.data.length > 0 ? prevPage.prevCursor : null,
      ...options,
    }
  );

  return {
    messages: rq,
    postMessage,
    editMessage,
    removeMessage,
    createRoom: createRoom.mutateAsync,
  };
};
