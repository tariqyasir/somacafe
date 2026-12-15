import React from 'react';

import { useFormikContext } from 'formik';

import { PreviewGif } from './components/PreviewGif';
import { PreviewMedia } from './components/PreviewMedia';
import { PreviewURLQuery } from './components/PreviewURL';

export const Preview = () => {
  const { values } = useFormikContext<any>();

  const hidePreviewURL = values.attachments > 0 || values?.gif;
  return (
    <div className="flex items-center flex-wrap">
      {!hidePreviewURL && <PreviewURLQuery />}
      <PreviewMedia />
      <PreviewGif />
    </div>
  );
};
