import classNames from 'classnames';
import cntl from 'cntl';
import moment from 'moment';

import IconDeletePost from '@/assets/icons/delete.svg';
import IconEllipsis from '@/assets/icons/ellipsis.svg';
import IconEditPosts from '@/assets/icons/posts.svg';
import { Button } from '@/components/atoms/buttons/Button';
import { ButtonIcon } from '@/components/atoms/buttons/ButtonIcon';
import { Link } from '@/components/atoms/common/Link';
import paths from '@/utils/constants/paths.constants';
import { parseHTMLRoomMessage } from '@/utils/helpers/parseHTMLRoomMessage';

import { Dropdown } from '../../common/Dropdown';
import { useModal, Modal } from '../../common/Modal';

export type MessangerRoomProps = {
  className?: string;
  image?: string;
  title: string;
  updatedAt?: number;
  subtitle?: string;
  placeholder?: string;
  id: string;
  isActive?: boolean;
  onClick?: (id: string) => void;
  onHideRoom?: (id: string) => void;
  isPublic?: boolean;
  unreadCount?: number;
};

const rootStyles = cntl`
  messanger-room
  relative
  flex
  justify-between
  p-16
  lg:hover:bg-primary-20
  rounded-xl
  group
`;

export const MessangerRoom = ({
  className,
  id,
  image,
  updatedAt,
  title,
  placeholder,
  subtitle,
  isActive,
  onClick,
  isPublic,
  onHideRoom,
  unreadCount,
}: MessangerRoomProps) => {
  const { isOpen, openModal, closeModal } = useModal();
  return (
    <Link
      to={paths.message(id)}
      onClick={onClick ? () => onClick(id) : null}
      className={classNames(
        rootStyles,
        {
          'after:content-[""] after:absolute after:right-0 after:top-0 after:bottom-0 after:h-[50px] after:m-auto after:w-[2px] after:bg-primary':
            isActive,
        },
        className
      )}
    >
      <div className="flex items-center space-x-8">
        <img
          className="h-[48px] w-[48px] object-cover rounded-full"
          src={image || '/assets/images/profile.jpg'}
          alt="room image"
        />
        <div>
          <div className="flex items-center">
            <div className="font-bold">{title}</div>
            {placeholder && !isPublic && (
              <div className="text-sm ml-4 dark:text-white-50 text-dark-50">
                {placeholder}
              </div>
            )}
          </div>
          <div
            className={classNames('line-clamp-1 max-w-[200px]', {
              'font-bold text-primary': !!unreadCount,
            })}
          >
            {subtitle && parseHTMLRoomMessage(subtitle)}
          </div>
        </div>
      </div>
      {updatedAt && (
        <div className="flex items-center">
          <div className="flex flex-col items-end">
            <div className="text-sm whitespace-nowrap">
              {moment.unix(updatedAt).fromNow(true)}
            </div>
            {!!unreadCount && (
              <div className="text-white font-bold bg-primary w-[20px] h-[20px] flex items-center justify-center text-[10px] mt-[2px] rounded-full">
                {unreadCount}
              </div>
            )}
          </div>
          <div className="lg:hidden lg:group-hover:block ml-[8px]">
            <Dropdown
              header="Post actions"
              trigger={<ButtonIcon icon={<IconEllipsis />} />}
            >
              <Button
                category="dropdownbutton"
                size="sm"
                className="w-full"
                to={paths.roomInfo(id)}
                iconBefore={<IconEditPosts />}
              >
                Room info
              </Button>
              <Button
                category="dropdownbutton"
                size="sm"
                className="w-full"
                onClick={openModal}
                iconBefore={<IconDeletePost />}
              >
                Delete room
              </Button>
            </Dropdown>
          </div>
        </div>
      )}

      <Modal header="Are you sure?" isOpen={isOpen} onClose={closeModal}>
        <div className="flex items-center space-x-[8px]">
          <Button
            onClick={() => {
              if (onHideRoom) onHideRoom(id);
              closeModal();
            }}
          >
            Yes
          </Button>
          <Button category="secondary" onClick={closeModal}>
            No
          </Button>
        </div>
      </Modal>
    </Link>
  );
};
