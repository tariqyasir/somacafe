import { v4 as uuid } from 'uuid';

export const formStreamId = (userHash: string) => {
  return `${userHash}_${uuid()}`;
};
