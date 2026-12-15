export interface MessageTypes {
  mine: boolean;
  createdAt: number;
  msg: string;
  sentAt: string;
  user: MessageUser;
  from: string;
  id: string;
  seen: boolean;
}

interface MessageUser {
  img: string;
  name: string;
  username: string;
}
