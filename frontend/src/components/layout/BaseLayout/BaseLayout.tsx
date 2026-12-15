import { ReactNode } from 'react';

import classNames from 'classnames';
import cntl from 'cntl';
import StickyBox from 'react-sticky-box';

import { BackToTop } from '@/components/atoms/buttons/BackToTop';
import { Modal, useModal } from '@/components/molecules/common/Modal';
import { MobileBottomNavigationQuery } from '@/components/molecules/navigation/MobileBottomNavigation';
import { SideNavigationQuery } from '@/components/molecules/navigation/SideNavigation';
import { BlockInviteFriends } from '@/components/organisms/blocks/BlockInviteFriends';
import TrendsForYouWithQuery from '@/components/organisms/blocks/TrendsForYou';
import WhoToFollowWithQuery from '@/components/organisms/blocks/WhoToFollow';
import { Header } from '@/components/organisms/common/Header';
import { MessangerModal } from '@/components/organisms/common/MessangerModal';
import { FormEditorQuery } from '@/components/organisms/forms/FormEditor';
import { useProfile } from '@/query/useProfile';

export type Props = {
  className?: string;
  children?: ReactNode;
  meta?: ReactNode;
  isChildrenBlur?: boolean;
  isFollowModule?: boolean;
  isTrendsModule?: boolean;
  isFilledBackground?: boolean;
  title: string;
};

const rootStyles = cntl`
  base-layout
  pt-[20px]
  lg:pt-[70px]
  pb-[36px]
  lg:pb-0
`;

const layoutStyles = cntl`
  relative
  container
  px-0
  lg:px-16
  py-24
  flex
  flex-col
  lg:flex-row
  items-start
  lg:space-x-40
`;

export const BaseLayout = ({
  className,
  children,
  meta,
  isChildrenBlur,
  isFollowModule = true,
  isTrendsModule = true,
  isFilledBackground,
  title,
}: Props) => {
  const { data } = useProfile(true);
  const { isOpen, closeModal, openModal } = useModal();

  return (
    <>
      <div className={classNames(rootStyles, className)}>
        {meta}

        <Header
          title={title}
          name={data?.username}
          image={data?.ava_src}
          userId={data?.id}
          onOpenPostModal={openModal}
          isAdmin={data?.isAdmin}
        />

        <div className={layoutStyles}>
          <StickyBox
            className="md:w-2/6 xl:w-1/4 hidden lg:block bg-white dark:bg-dark p-16 rounded-xl"
            offsetTop={94}
            offsetBottom={16}
          >
            <SideNavigationQuery onOpenPostModal={openModal} />
          </StickyBox>
          <main
            className={classNames('relative w-full md:4/6 xl:w-1/2', {
              'rounded-xl p-16': isChildrenBlur,
              'bg-white dark:bg-dark lg:rounded-xl overflow-hidden':
                isFilledBackground,
            })}
          >
            {children}
          </main>

          <StickyBox
            className="w-1/4 hidden xl:block space-y-24 rounded-xl"
            offsetTop={94}
            offsetBottom={94}
          >
            <div className="rounded-xl bg-white dark:bg-dark">
              <div className="rounded-xl flex">
                <BlockInviteFriends />
              </div>
            </div>
            {isFollowModule && (
              <div className="rounded-xl bg-white dark:bg-dark">
                <div className="rounded-xl flex">
                  <WhoToFollowWithQuery />
                </div>
              </div>
            )}
            {isTrendsModule && (
              <div className="rounded-xl bg-white dark:bg-dark">
                <div className="rounded-xl flex">
                  <TrendsForYouWithQuery />
                </div>
              </div>
            )}
          </StickyBox>
        </div>
      </div>
      <MessangerModal />
      <MobileBottomNavigationQuery />
      <BackToTop className="fixed right-[8px] lg:bottom-[8px] bottom-[50px]" />
      <Modal header="Add new post" onClose={closeModal} isOpen={isOpen}>
        <FormEditorQuery id="modal-editor" onSuccess={closeModal} />
      </Modal>
    </>
  );
};
