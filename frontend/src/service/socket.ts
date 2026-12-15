import { io } from 'socket.io-client';

const socket = io(process.env.NEXT_PUBLIC_WSS_URL || '', {
  transports: ['websocket'],
  withCredentials: true,
});

export const subscribeSocketEvent = (
  eventCode: string,
  handler: (...args: any[]) => any,
  updateData?: (value: any) => void
) => {
  socket.on(eventCode, (data: any) => handler(data, updateData));
};

export const unSubscribeSocketEvent = (eventCode: string) => {
  socket.off(eventCode);
};

export const handleSocketEvent = (eventCode: string, data: any) => {
  socket.emit(eventCode, JSON.stringify(data));
};
