import { ReactNode } from 'react';

import classNames from 'classnames';
import cntl from 'cntl';
import { useDropzone } from 'react-dropzone';

import { Button } from '@/components/atoms/buttons/Button';

export type EmojiFormUploadStep1Props = {
  className?: string;
  children?: string | ReactNode;
  onDrop?: (files: any) => void;
  isDisabled?: boolean;
};

const rootStyles = cntl`
  emoji-form-upload-step1
`;

export const EmojiFormUploadStep1 = ({
  className,
  onDrop,
  isDisabled,
}: EmojiFormUploadStep1Props) => {
  const { getInputProps, open } = useDropzone({
    noClick: true,
    multiple: false,
    disabled: isDisabled,
    onDrop,
    accept: ['image/*'],
  });
  return (
    <div className={classNames(rootStyles, className)}>
      <Button type="button" isDisabled={isDisabled} onClick={open}>
        Upload Image
      </Button>
      <input {...getInputProps()} />
    </div>
  );
};
