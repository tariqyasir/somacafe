import classNames from 'classnames';
import cntl from 'cntl';

export type SettingsHorizontalLineProps = {
  className?: string;
};

const rootStyles = cntl`
  settings-horizontal-line
`;

export const SettingsHorizontalLine = ({
  className,
}: SettingsHorizontalLineProps) => {
  return (
    <div className={classNames(rootStyles, className)}>
      <div className="border-b-2 w-full border-grey mb-16"></div>
    </div>
  );
};
