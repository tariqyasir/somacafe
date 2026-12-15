import * as Yup from 'yup';

import { MESSAGE_REQUIRED } from '../constants/messages.constants';

const reportSchema = Yup.object().shape({
  reason: Yup.string().required(MESSAGE_REQUIRED),
});

export default reportSchema;
