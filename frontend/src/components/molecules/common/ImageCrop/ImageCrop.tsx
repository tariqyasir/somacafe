import { useRef, useState } from 'react';

import classNames from 'classnames';
import cntl from 'cntl';
import ReactCrop, {
  centerCrop,
  Crop,
  makeAspectCrop,
  PixelCrop,
} from 'react-image-crop';

import { Button } from '@/components/atoms/buttons/Button';
import { useDebounceEffect } from '@/utils/hooks/useDebounceEffect';

import { canvasPreview } from './CanvasPreview';

export type ImageCropProps = {
  className?: string;
  imgSrc?: string;
  aspect?: number;
  onSave?: (image: string) => void;
};

const rootStyles = cntl`
  image-crop
  space-y-[24px]
`;

// This is to demonstate how to make and center a % aspect crop
// which is a bit trickier so we use some helper functions.
function centerAspectCrop(
  mediaWidth: number,
  mediaHeight: number,
  aspect: number
) {
  return centerCrop(
    makeAspectCrop(
      {
        unit: '%',
        width: 100,
      },
      aspect,
      mediaWidth,
      mediaHeight
    ),
    mediaWidth,
    mediaHeight
  );
}

export const ImageCrop = ({
  className,
  imgSrc,
  aspect = 1 / 1,
  onSave,
}: ImageCropProps) => {
  const previewCanvasRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const [crop, setCrop] = useState<Crop>();
  const [completedCrop, setCompletedCrop] = useState<PixelCrop>();

  function onImageLoad(e: React.SyntheticEvent<HTMLImageElement>) {
    if (aspect) {
      const { width, height } = e.currentTarget;
      setCrop(centerAspectCrop(width, height, aspect));
    }
  }

  useDebounceEffect(
    async () => {
      if (
        completedCrop?.width &&
        completedCrop?.height &&
        imgRef.current &&
        previewCanvasRef.current
      ) {
        // We use canvasPreview as it's much faster than imgPreview.
        canvasPreview(imgRef.current, previewCanvasRef.current, completedCrop);
      }
    },
    100,
    [completedCrop]
  );

  return (
    <div className={classNames(rootStyles, className)}>
      <div className="space-y-[16px]">
        {Boolean(imgSrc) && (
          <ReactCrop
            className="flex-1"
            crop={crop}
            onChange={(_, percentCrop) => setCrop(percentCrop)}
            onComplete={(c) => {
              setCompletedCrop(c);
            }}
            aspect={1 / 1}
          >
            <img ref={imgRef} alt="Crop me" src={imgSrc} onLoad={onImageLoad} />
          </ReactCrop>
        )}
        {Boolean(completedCrop) && (
          <canvas
            className="m-auto"
            ref={previewCanvasRef}
            style={{
              objectFit: 'contain',
              width: completedCrop?.width,
              height: completedCrop?.height,
            }}
          />
        )}
      </div>
      <Button
        onClick={() => {
          if (onSave && previewCanvasRef.current) {
            onSave(previewCanvasRef.current.toDataURL('image/jpg'));
          }
        }}
      >
        Save
      </Button>
    </div>
  );
};
