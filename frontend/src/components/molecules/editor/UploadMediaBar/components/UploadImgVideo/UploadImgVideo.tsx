// @ts-nocheck
import React from 'react';

import { useFormikContext } from 'formik';

import UploadIcon from '@/assets/icons/uploadimages.svg';
import { ButtonIcon } from '@/components/atoms/buttons/ButtonIcon';
import { toBase64 } from '@/utils/helpers/toBase64';

export const UploadImgVideo = () => {
  const { values, setFieldValue } = useFormikContext<any>();
  return (
    <ButtonIcon
      htmlFor={`${values.type}-attachments`}
      icon={<UploadIcon />}
      Tag="label"
    >
      <input
        hidden
        onChange={async (event) => {
          const attachments = [];

          // eslint-disable-next-line no-restricted-syntax
          for (const attachment of Array.from(event.currentTarget.files)) {
            // eslint-disable-next-line no-await-in-loop
            const result = await toBase64(attachment);
            attachments.push(result);
          }

          setFieldValue('attachments', [...values.attachments, ...attachments]);
          // eslint-disable-next-line no-param-reassign
          event.target.value = '';
        }}
        type="file"
        // accept="image/png, image/gif, image/jpeg, video/mp4, video/x-m4v, video/*" // for video
        accept="image/png, image/gif, image/jpeg"
        multiple
        id={`${values.type}-attachments`}
      />
    </ButtonIcon>
  );
};
