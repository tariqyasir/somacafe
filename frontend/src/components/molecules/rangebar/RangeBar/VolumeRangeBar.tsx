import classNames from 'classnames';

export type VolumeRangeBarProps = {
  className?: string;
  value: number;
  handleChange: (value: number) => void;
};

export const VolumeRangeBar = ({
  className,
  value,
  handleChange,
}: VolumeRangeBarProps) => {
  return (
    <input
      id="steps-range"
      type="range"
      min="0"
      max="100"
      value={value}
      onChange={(e) => handleChange(Number(e.target.value))}
      step="1"
      className={classNames(
        className,
        'w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer range-lg dark:bg-gray-700'
      )}
    />
  );
};
