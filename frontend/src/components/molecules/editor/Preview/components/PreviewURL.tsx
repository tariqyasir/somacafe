/* eslint-disable @typescript-eslint/naming-convention */
// @ts-nocheck
import React, { useEffect, useState } from 'react';

import { useFormikContext } from 'formik';

import IconClose from '@/assets/icons/close-circle.svg';
import { Button } from '@/components/atoms/buttons/Button';
import { PostURLPreview } from '@/components/molecules/posts/PostURLPreview';

import { getPreview } from './utils/getPreview';

export const PreviewURL = () => {
  const [previewCard, setPreview] = useState(() => null);
  const [enablePreview, setEnablePreview] = useState(() => true);
  const { values, setFieldValue } = useFormikContext();

  useEffect(() => {
    let cancel = false;
    getPreview(values.contentText).then((card) => {
      if (!cancel) {
        if (typeof card === 'string') {
          setFieldValue('attachments', [
            {
              type: 'image',
              src: card,
            },
          ]);
        } else {
          setPreview(card);
        }
      }
    });

    return () => {
      cancel = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [values.content]);

  if (!enablePreview || !previewCard) {
    return null;
  }

  const disablePreview = () => setEnablePreview(false);

  if (!previewCard.title) return null;

  return (
    <div className="relative w-full mt-[24px]">
      <Button
        className="absolute top-[8px] right-[8px]"
        size="xs"
        iconBefore={<IconClose />}
        onClick={disablePreview}
      />
      <PostURLPreview
        image={previewCard.image}
        description={previewCard.description}
        title={previewCard.title}
        url={previewCard.url}
        mediaType={previewCard.mediaType}
        website={previewCard.website}
        videoUrl={previewCard.videoUrl}
      />
    </div>
  );
};

export const PreviewURLQuery = () => {
  return <PreviewURL />;
};
