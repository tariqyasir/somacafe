import * as Yup from 'yup';

import { MESSAGE_REQUIRED } from '../constants/messages.constants';

const editRoomSchema = Yup.object().shape({
  name: Yup.string().required(MESSAGE_REQUIRED),
});

export default editRoomSchema;
