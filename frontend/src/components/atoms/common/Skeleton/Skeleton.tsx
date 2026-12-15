import clsx from 'classnames';
import cntl from 'cntl';

export type Props = {
  className?: string;

  height?: number;
  width?: number;
  full?: boolean;
};

const rootStyles = cntl`
  skeleton
  animate-pulse
  max-w-full
  bg-gray-100
  dark:bg-dark
  rounded-xl
`;

export const Skeleton = ({
  className,
  height = 20,
  width,
  full = true,
}: Props) => {
  return (
    <div
      style={{ height, width }}
      className={clsx(rootStyles, { 'w-full': full }, className)}
    />
  );
};

export default Skeleton;
