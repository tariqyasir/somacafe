import * as Yup from 'yup';

import config from '@/utils/constants/config.constants';

const postSchema = Yup.object().shape({
  content: Yup.string().max(config.maxPostCharacters),
});

export default postSchema;
