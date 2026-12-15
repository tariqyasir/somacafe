import classNames from 'classnames';
import cntl from 'cntl';
import { useDropzone } from 'react-dropzone';

export type DropzoneProps = {
  className?: string;
  onDrop?: (value: any) => void;
  name?: string;
};

const rootStyles = cntl`
  dropzone
  h-[200px]
  w-full
  border-2
  border-dashed
  border-primary
  rounded-xl
  flex
  items-center
  justify-center
`;

export const Dropzone = ({
  className,
  onDrop,
  name = 'files',
}: DropzoneProps) => {
  const { getRootProps, getInputProps, isDragAccept, isDragReject } =
    useDropzone({
      onDrop,
      accept: ['image/*', 'video/*'],
    });
  return (
    <div
      className={classNames(
        rootStyles,
        {
          'bg-red': isDragReject,
          'bg-green/50': isDragAccept,
          'bg-white/50 dark:bg-dark/50': !isDragAccept && !isDragReject,
        },
        className
      )}
      {...getRootProps()}
    >
      <span className="lg:hidden">Click to</span>&nbsp;
      <span className="hidden lg:inline-block">Drag or</span>&nbsp;
      <span className="text-primary underline">upload</span>&nbsp;
      <span>{name}</span>
      <input {...getInputProps()} />
    </div>
  );
};
