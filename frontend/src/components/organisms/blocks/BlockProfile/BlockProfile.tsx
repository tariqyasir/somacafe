import classNames from 'classnames';
import cntl from 'cntl';

import { Spinner } from '@/components/atoms/common/Spinner';
import { useModal, Modal } from '@/components/molecules/common/Modal';
import { ProfileNavigation } from '@/components/molecules/navigation/ProfileNavigation';
import { ProfileHeaderQuery } from '@/components/molecules/profile/ProfileHeader';
import { ProfileInformation } from '@/components/molecules/profile/ProfileInformation';
import { UserTypes } from '@/utils/constants/types/user.types';

import { FormEditProfileQuery } from '../../forms/FormEditProfile';

export type BlockProfileProps = {
  className?: string;
  user: UserTypes;
  mine?: boolean;
  active?: 'posts' | 'replies' | 'likes' | 'media' | 'streams';
};

const rootStyles = cntl`
  block-profile
  bg-white
  dark:bg-dark
  lg:rounded-xl
  lg:mb-16
  border-b
  border-dark/5
  dark:border-white/5
  lg:border-none
`;

export const BlockProfile = ({
  className,
  user,
  mine,
  active,
}: BlockProfileProps) => {
  const { isOpen, closeModal, openModal } = useModal();

  return (
    <div className={classNames(rootStyles, className)}>
      {user ? (
        <>
          <ProfileHeaderQuery
            isMine={mine}
            avatarImage={user.ava_src}
            backgroundImage={user.profile_background_url}
            id={user.id}
            onClickEdit={openModal}
            isFollowing={user.isFollowed}
          />

          <ProfileInformation
            className="p-12"
            username={user?.username}
            displayName={user.displayName}
            following_count={user.following_count}
            followers_count={user.followers_count}
            bio={user.bio}
            joined={user.created_at}
            userId={user?.username}
            mine={mine}
            isFollowingMe={user.isFollowingMe}
          />
          <ProfileNavigation
            userId={user?.username}
            mine={mine}
            className="p-12"
            active={active}
          />

          <Modal onClose={closeModal} header="My profile" isOpen={isOpen}>
            <FormEditProfileQuery onSuccess={closeModal} />
          </Modal>
        </>
      ) : (
        <Spinner height={300} />
      )}
    </div>
  );
};
