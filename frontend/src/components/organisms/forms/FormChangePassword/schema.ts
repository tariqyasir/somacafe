import * as Yup from 'yup';

import {
  MESSAGE_PASSWORD_CONFIRM,
  MESSAGE_REQUIRED,
} from '@/utils/forms/constants/messages.constants';

const changePasswordSchema = Yup.object().shape({
  oldPassword: Yup.string().required(MESSAGE_REQUIRED),
  newPassword: Yup.string().required(MESSAGE_REQUIRED),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('newPassword'), null], MESSAGE_PASSWORD_CONFIRM)
    .required(MESSAGE_REQUIRED),
});

export default changePasswordSchema;
