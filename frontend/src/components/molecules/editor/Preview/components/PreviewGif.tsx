// @ts-nocheck
import React from 'react';

import { useFormikContext } from 'formik';

import IconClose from '@/assets/icons/close-circle.svg';
import { Button } from '@/components/atoms/buttons/Button';

export const PreviewGif = () => {
  const { values, setFieldValue } = useFormikContext();

  const removeGif = () => setFieldValue('gif', '');

  if (!values.gif) {
    return null;
  }

  return (
    <div className="relative m-auto inline-flex mt-[24px]">
      <Button
        className="absolute top-[8px] right-[8px]"
        size="xs"
        iconBefore={<IconClose />}
        onClick={removeGif}
      />
      <img
        className="h-full rounded-xl max-h-[200px]"
        alt="GIF"
        src={values.gif}
      />
    </div>
  );
};
