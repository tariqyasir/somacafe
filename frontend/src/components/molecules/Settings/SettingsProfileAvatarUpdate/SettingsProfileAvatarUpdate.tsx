import classNames from 'classnames';
import cntl from 'cntl';

export type SettingsProfileAvatarUpdateProps = {
  className?: string;
  avatarImage?: string;
};

const rootStyles = cntl`
  settings-profile-avatar-update
`;

export const SettingsProfileAvatarUpdate = ({
  className,
  avatarImage,
}: SettingsProfileAvatarUpdateProps) => {
  return (
    <div className={classNames(rootStyles, className)}>
      <img
        className="w-full h-full rounded-full object-cover"
        src={avatarImage || '/assets/images/profile.jpg'}
        alt="avatar"
      ></img>
    </div>
  );
};
