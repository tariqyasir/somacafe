import classNames from 'classnames';
import cntl from 'cntl';
import { useRouter } from 'next/router';

import MessageIcon from '@/assets/icons/info-2.svg';
import { ButtonIcon } from '@/components/atoms/buttons/ButtonIcon';
import paths from '@/utils/constants/paths.constants';

export type MessangerHeaderProps = {
  className?: string;
  image?: string;
  title?: string;
  subtitle?: string;
  roomId?: any;
};

const rootStyles = cntl`
  messanger-header
  h-[53px]
  flex
  items-center
  justify-between
  sticky
  top-0
`;

export const MessangerHeader = ({
  className,
  subtitle,
  title,
  image,
  roomId,
}: MessangerHeaderProps) => {
  const { query, push } = useRouter();
  return (
    <div className={classNames(rootStyles, className)}>
      <div className="flex items-center space-x-8">
        {(image || subtitle) && (
          <img
            className="w-[20px] h-[20px] object-cover rounded-full"
            src={image || '/assets/images/profile.jpg'}
            alt={title}
          />
        )}
        <div>
          <div className="font-bold">{title}</div>
          {subtitle && (
            <div className="text-sm dark:text-white-50 text-dark-50">
              @{subtitle} (owner)
            </div>
          )}
        </div>
      </div>
      <ButtonIcon
        icon={<MessageIcon />}
        onClick={() => {
          push(paths.roomInfo(roomId || (query.room_id as string)));
        }}
      />
    </div>
  );
};
