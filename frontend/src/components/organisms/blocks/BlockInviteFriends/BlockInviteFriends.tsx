import classNames from 'classnames';
import cntl from 'cntl';

import IconNewUser from '@/assets/icons/newuser.svg';
import { Button } from '@/components/atoms/buttons/Button';
import { Title } from '@/components/atoms/common/Title';
import { useModal, Modal } from '@/components/molecules/common/Modal';

import { FormInviteFriendsQuery } from '../../forms/FormInviteFriends';

export type BlockInviteFriendsProps = {
  className?: string;
  inviteemail?: string;
  invitename?: string;
};

const rootStyles = cntl`
  block-invite-friends
`;

export const BlockInviteFriends = ({
  className,
  inviteemail,
  invitename,
}: BlockInviteFriendsProps) => {
  const { isOpen, closeModal, openModal } = useModal();
  function renderInviteFriends() {
    return (
      <div className="space-y-16">
        {inviteemail}
        {invitename}
        <FormInviteFriendsQuery onSuccess={closeModal} />
      </div>
    );
  }
  return (
    <div className={classNames(rootStyles, className)}>
      <div className="flex flex-row ...">
        <div className="flex flex-row p-12 w-full">
          <Title icon={<IconNewUser />}>Invite a Friend</Title>
        </div>
      </div>
      <div className="flex p-12 w-full">
        <p>
          Click on the button below to send your friends a registration code!!
        </p>
      </div>
      <div className="flex p-12 w-full">
        <Button
          onClick={openModal}
          className="mb-24 rounded-[5px]"
          iconBefore={<IconNewUser />}
        >
          Invite Friend
        </Button>
        <Modal onClose={closeModal} header="Invite Friend" isOpen={isOpen}>
          {renderInviteFriends()}
        </Modal>
      </div>
    </div>
  );
};
