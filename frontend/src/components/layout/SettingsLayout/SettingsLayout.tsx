import { JSXElementConstructor, ReactElement, ReactNode } from 'react';

import classNames from 'classnames';
import cntl from 'cntl';
import StickyBox from 'react-sticky-box';

import { ButtonBack } from '@/components/atoms/buttons/ButtonBack';
import { Title } from '@/components/atoms/common/Title';
import { useModal, Modal } from '@/components/molecules/common/Modal';
import { MobileBottomNavigationQuery } from '@/components/molecules/navigation/MobileBottomNavigation';
import {
  SettingsNavigation,
  SettingsNavigationActiveType,
} from '@/components/molecules/navigation/SettingsNavigation';
import { SideNavigationQuery } from '@/components/molecules/navigation/SideNavigation';
import { Header } from '@/components/organisms/common/Header';
import { FormEditorQuery } from '@/components/organisms/forms/FormEditor';
import { useSession } from '@/query/useSession';

export type Props = {
  className?: string;
  children?: ReactNode;
  meta?: ReactNode;
  icon?: ReactElement<any, string | JSXElementConstructor<any>>;
  title?: string;
  active?: SettingsNavigationActiveType;
  isBack?: boolean;
};

const rootStyles = cntl`
  settings-layout
  relative
  min-h-screen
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

export const SettingsLayout = ({
  className,
  children,
  meta,
  title,
  icon,
  active,
  isBack,
}: Props) => {
  const { data } = useSession({ required: true });
  const { isOpen, closeModal, openModal } = useModal();
  return (
    <>
      <div className={classNames(rootStyles, className)}>
        <Header
          title={title}
          name={data?.user?.username}
          image={data?.user?.image}
          userId={data?.user?.id}
          hideDesktop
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
              'relative w-full lg:w-9/12 bg-white dark:bg-dark flex p-[16px] lg:p-24 lg:pt-0 lg:rounded-xl lg:divide-x dark:lg:divide-white/5 lg:divide-dark/5'
            )}
          >
            <SettingsNavigation active={active} />
            <div className="w-full">
              {title && (
                <div className="hidden space-x-[8px] h-[55px] lg:flex justify-start items-center border-b border-dark/5 dark:border-white/5 px-[16px]">
                  {isBack && <ButtonBack />}
                  <Title icon={icon}>{title}</Title>
                </div>
              )}
              <div className="lg:p-[16px]">{children}</div>
            </div>
          </main>
        </div>
        <MobileBottomNavigationQuery />
        <Modal header="Add new post" onClose={closeModal} isOpen={isOpen}>
          <FormEditorQuery id="modal-form" onSuccess={closeModal} />
        </Modal>
      </div>
    </>
  );
};
