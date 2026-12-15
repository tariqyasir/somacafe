import * as Yup from 'yup';

import { MESSAGE_REQUIRED } from '../constants/messages.constants';

const bugReportSchema = Yup.object().shape({
  bugDescription: Yup.string().required(MESSAGE_REQUIRED),
  system: Yup.string().required(MESSAGE_REQUIRED),
  browser: Yup.string().required(MESSAGE_REQUIRED),
  bugOption: Yup.string().required(MESSAGE_REQUIRED),
  attachments: Yup.array().min(1, MESSAGE_REQUIRED),
});

export default bugReportSchema;
