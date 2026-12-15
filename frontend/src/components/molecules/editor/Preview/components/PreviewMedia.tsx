// @ts-nocheck
import React from 'react';

import { useFormikContext } from 'formik';

import { PostImageGrid } from '@/components/molecules/posts/PostImageGrid';

export const PreviewMedia = () => {
  const { values, setFieldValue } = useFormikContext();

  const removeMedia = (index) =>
    setFieldValue(
      'attachments',
      values.attachments.filter((attachment, idx) => index !== idx)
    );

  if (values.attachments.length === 0) {
    return null;
  }

  return (
    <div className="relative w-full flex flex-wrap mt-[24px]">
      <PostImageGrid
        images={values.attachments.map((file) => {
          return {
            src: file.size ? URL.createObjectURL(file) : file.src,
            type: file.type,
          };
        })}
        onRemove={removeMedia}
      />
    </div>
  );
};
