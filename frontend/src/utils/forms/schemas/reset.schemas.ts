import * as Yup from 'yup';

import {
  MESSAGE_REQUIRED,
  MESSAGE_PASSWORD_CONFIRM,
} from '../constants/messages.constants';

const resetSchema = Yup.object().shape({
  password: Yup.string().required(MESSAGE_REQUIRED),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('password'), null], MESSAGE_PASSWORD_CONFIRM)
    .required(MESSAGE_REQUIRED),
});

export default resetSchema;
