import classNames from 'classnames';
import cntl from 'cntl';

export type SettingsBannerUpdateProps = {
  className?: string;
  backgroundImage?: string;
};

const rootStyles = cntl`
  settings-banner-update
`;

export const SettingsBannerUpdate = ({
  className,
  backgroundImage,
}: SettingsBannerUpdateProps) => {
  return (
    <div className={classNames(rootStyles, className)}>
      {' '}
      <div>
        <img
          className="h-full w-full object-cover"
          src={backgroundImage || '/assets/images/background-placeholder.jpg'}
          alt="head"
        />
      </div>
    </div>
  );
};
