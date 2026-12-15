import * as Yup from 'yup';

import {
  MESSAGE_EMAIL,
  MESSAGE_REQUIRED,
  MESSAGE_SPACE,
} from '../constants/messages.constants';
import { EMAIL_REGEX } from '../constants/regex.contants';

const editProfileSchema = Yup.object().shape({
  bio: Yup.string().required(MESSAGE_REQUIRED),
  name: Yup.string().required(MESSAGE_REQUIRED),
  email: Yup.string()
    .trim(MESSAGE_SPACE)
    .strict(true)
    .matches(EMAIL_REGEX, MESSAGE_EMAIL)
    .required(MESSAGE_REQUIRED),
});

export default editProfileSchema;
