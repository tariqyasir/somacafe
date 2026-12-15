import * as Yup from 'yup';

import { MESSAGE_REQUIRED } from '../constants/messages.constants';

const forgotcodeSchema = Yup.object().shape({
  code: Yup.string().required(MESSAGE_REQUIRED),
});

export default forgotcodeSchema;
