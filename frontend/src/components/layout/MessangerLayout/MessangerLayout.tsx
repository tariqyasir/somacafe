import { ReactNode } from 'react';

import classNames from 'classnames';
import cntl from 'cntl';
import StickyBox from 'react-sticky-box';

import { useModal, Modal } from '@/components/molecules/common/Modal';
import { MobileBottomNavigationQuery } from '@/components/molecules/navigation/MobileBottomNavigation';
import { SideNavigationQuery } from '@/components/molecules/navigation/SideNavigation';
import { Header } from '@/components/organisms/common/Header';
import { FormEditorQuery } from '@/components/organisms/forms/FormEditor';
import { useSession } from '@/query/useSession';

export type Props = {
  className?: string;
  children?: ReactNode;
  meta?: ReactNode;
  title: string;
};

const rootStyles = cntl`
  messanger-layout
  relative
  text-[14px]
`;

const layoutStyles = cntl`
  relative
  container
  px-0
  lg:px-16
  py-[44px]
  lg:py-24
  flex
  flex-col
  lg:flex-row
  items-start
  lg:space-x-40
`;

export const MessangerLayout = ({
  className,
  children,
  meta,
  title,
}: Props) => {
  const { data } = useSession({ required: true });
  const { isOpen, closeModal, openModal } = useModal();

  return (
    <div className={classNames(rootStyles, className)}>
      <Header
        name={data?.user?.username}
        image={data?.user?.image}
        userId={data?.user?.id}
        hideDesktop
        title={title}
        onOpenPostModal={openModal}
        isAdmin={data?.isAdmin}
      />

      {meta}

      <div className={layoutStyles}>
        <StickyBox
          className="w-1/4 hidden lg:block bg-white dark:bg-dark p-16 lg:rounded-xl"
          offsetTop={16}
          offsetBottom={16}
        >
          <SideNavigationQuery onOpenPostModal={openModal} />
        </StickyBox>
        <main
          className={classNames(
            'relative w-full lg:w-9/12 h-[calc(var(--app-height)-88px-env(safe-area-inset-bottom))] lg:h-[calc(var(--app-height)-48px)] bg-white dark:bg-dark flex p-[16px] lg:p-24 lg:rounded-xl lg:divide-x dark:lg:divide-white/10 lg:divide-dark/10'
          )}
        >
          {children}
        </main>
      </div>
      <MobileBottomNavigationQuery />
      <Modal header="Add new post" onClose={closeModal} isOpen={isOpen}>
        <FormEditorQuery id="modal-editor" onSuccess={closeModal} />
      </Modal>
    </div>
  );
};
