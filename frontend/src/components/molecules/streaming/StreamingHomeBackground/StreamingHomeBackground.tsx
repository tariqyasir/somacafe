import classNames from 'classnames';

export type StreamingHomeBackgroundProps = {
  className?: string;
};

export const StreamingHomeBackground = ({
  className,
}: StreamingHomeBackgroundProps) => {
  return (
    <div
      className={classNames(
        'relative  rounded-xl h-[80px] w-full before:absolute text-primary text-xl lg:text-2xl flex items-center lg:justify-center font-bold',
        className
      )}
    >
      <span className="relative">Welcome to Soma Cafe Live Streaming</span>
    </div>
  );
};
