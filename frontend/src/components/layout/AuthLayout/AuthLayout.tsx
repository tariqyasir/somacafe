import { ReactNode } from 'react';

import clsx from 'classnames';
import cntl from 'cntl';

import { Modal, useModal } from '@/components/molecules/common/Modal';
import { AuthNoAccount } from '@/components/molecules/navigation/AuthNoAccount';
import { BlockContactUs } from '@/components/organisms/blocks/BlockContactUs';
import { BlockPricing } from '@/components/organisms/blocks/BlockPricing';
import { LoginHeader } from '@/components/organisms/common/LoginHeader';
import { FormLogin } from '@/components/organisms/forms/FormLogin';
import { FormRegister } from '@/components/organisms/forms/FormRegister';
import { useAuth } from '@/query/useAuth';
import { useSession } from '@/query/useSession';

export type Props = {
  className?: string;
  children?: ReactNode;
  meta?: ReactNode;
  isLoginButton?: boolean;
};

const rootStyles = cntl`
  auth-layout
  w-full
  lg:flex
  lg:top-[80px]
  top-[20px]
  min-h-screen
  mr-10
  lg:py-[80px]
  py-[60px]
`;

export const AuthLayout = ({
  className,
  children,
  meta,
  isLoginButton,
}: Props) => {
  useSession({ redirectIfFound: true });
  const { signIn, signUp } = useAuth();

  const {
    isOpen: isOpenLoginModal,
    closeModal: closeLoginModal,
    openModal: openLoginModal,
  } = useModal();
  const {
    isOpen: isOpenRegisterModal,
    closeModal: closeRegisterModal,
    openModal: openRegisterModal,
  } = useModal();
  const {
    isOpen: isOpenContactUsModal,
    closeModal: closeContactUsModal,
    openModal: openContactUsModal,
  } = useModal();
  const {
    isOpen: isOpenPricingModal,
    closeModal: closePricingModal,
    openModal: openPricingModal,
  } = useModal();
  return (
    <>
      <div className={clsx(rootStyles, className)}>
        {meta}

        <LoginHeader
          onOpenLoginModal={openLoginModal}
          onOpenRegisterModal={openRegisterModal}
          onOpenContactUsModal={openContactUsModal}
          onOpenPricingModal={openPricingModal}
        />

        <div className="w-full lg:p-24">
          {children}

          {isLoginButton && <AuthNoAccount />}
        </div>

        <Modal
          onClose={closeLoginModal}
          header="Log in"
          isOpen={isOpenLoginModal}
        >
          <FormLogin
            onSubmit={signIn}
            onClickRegister={() => {
              closeLoginModal();
              openRegisterModal();
            }}
          />
        </Modal>
        <Modal
          onClose={closeRegisterModal}
          header="Start for Free"
          isOpen={isOpenRegisterModal}
        >
          <FormRegister onSubmit={signUp} />
          <div className="text-center mt-8">
            Already have an Account?
            <button
              onClick={() => {
                closeRegisterModal();
                openLoginModal();
              }}
              className="bg-blue-500 text-white px-4 py-2 rounded-md ml-2"
            >
              Login
            </button>
          </div>
        </Modal>
        <Modal
          onClose={closeContactUsModal}
          header="Contact"
          isOpen={isOpenContactUsModal}
          isCancelButton={true}
        >
          <BlockContactUs />
        </Modal>
        <Modal
          onClose={closePricingModal}
          header="Pricing"
          isOpen={isOpenPricingModal}
          isCancelButton={true}
        >
          <BlockPricing />
        </Modal>
      </div>
    </>
  );
};

export default AuthLayout;
