import * as Yup from 'yup';

import {
  MESSAGE_EMAIL,
  MESSAGE_SPACE,
  MESSAGE_REQUIRED,
  MESSAGE_PASSWORD_CONFIRM,
} from '../constants/messages.constants';
import { EMAIL_REGEX } from '../constants/regex.contants';

const registerSchema = Yup.object().shape({
  email: Yup.string()
    .trim(MESSAGE_SPACE)
    .strict(true)
    .matches(EMAIL_REGEX, MESSAGE_EMAIL)
    .required(MESSAGE_REQUIRED),
  bio: Yup.string().required(MESSAGE_REQUIRED),
  name: Yup.string().required(MESSAGE_REQUIRED),
  surname: Yup.string().required(MESSAGE_REQUIRED),
  username: Yup.string().required(MESSAGE_REQUIRED),
  password: Yup.string().required(MESSAGE_REQUIRED),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('password'), null], MESSAGE_PASSWORD_CONFIRM)
    .required(MESSAGE_REQUIRED),
});

export default registerSchema;
