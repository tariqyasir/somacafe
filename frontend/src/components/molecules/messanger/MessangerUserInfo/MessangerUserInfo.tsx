import classNames from 'classnames';
import cntl from 'cntl';
import moment from 'moment';

export type MessangerUserInfoProps = {
  className?: string;
  followers: number;
  following: number;
  name: string;
  nickname: string;
  createdAt: string;
};

const rootStyles = cntl`
  messanger-user-info
  flex
  justify-center
  flex-col
  items-center
  text-center
  text-sm
  py-24
`;

export const MessangerUserInfo = ({
  className,
  createdAt,
  nickname,
  name,
  followers,
  following,
}: MessangerUserInfoProps) => {
  return (
    <div className={classNames('', rootStyles, className)}>
      <div className="flex space-x-8">
        <b>{name}</b>
        <div className="dark:text-white-50 text-dark-50">@{nickname}</div>
      </div>
      <div className="flex space-x-16">
        <div>
          <b>{followers}</b>{' '}
          <span className="dark:text-white-50 text-dark-50">Followers</span>
        </div>
        <div>
          <b>{following}</b>{' '}
          <span className="dark:text-white-50 text-dark-50">Following</span>
        </div>
      </div>
      <div className="dark:text-white-50 text-dark-50">{`Joined ${moment(
        createdAt
      ).format('LL')}`}</div>
    </div>
  );
};
