import { useRouter } from 'next/router';

import { Modal, useModal } from '@/components/molecules/common/Modal';
import { MessangerSearch } from '@/components/organisms/messanger/MessangerSearch';
import { MessagingScreen } from '@/components/screens/Messanger/MessagingScreen';
import { useMessages, useSearch } from '@/query/useMessages';

const Messaging = () => {
  const { createRoom } = useMessages();

  const { data: dataSearch, handleSearch } = useSearch();
  const { isOpen } = useModal(true);
  const { back } = useRouter();
  return (
    <>
      <MessagingScreen isMainScreen />

      <Modal maxWidth={600} isOpen={isOpen} onClose={() => back()}>
        <MessangerSearch
          onCreate={createRoom}
          data={dataSearch}
          onSearch={handleSearch}
        />
      </Modal>
    </>
  );
};

export default Messaging;
