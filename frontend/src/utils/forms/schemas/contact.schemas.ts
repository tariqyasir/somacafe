import * as Yup from 'yup';

import {
  MESSAGE_EMAIL,
  MESSAGE_SPACE,
  MESSAGE_REQUIRED,
} from '../constants/messages.constants';
import { EMAIL_REGEX } from '../constants/regex.contants';

const contactSchema = Yup.object().shape({
  email: Yup.string()
    .trim(MESSAGE_SPACE)
    .strict(true)
    .matches(EMAIL_REGEX, MESSAGE_EMAIL)
    .required(MESSAGE_REQUIRED),
  name: Yup.string().required(MESSAGE_REQUIRED),
  message: Yup.string().required(MESSAGE_REQUIRED),
});

export default contactSchema;
