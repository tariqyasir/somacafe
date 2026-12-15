import classNames from 'classnames';
import cntl from 'cntl';

import { Button } from '@/components/atoms/buttons/Button';
import { FormLogin } from '@/components/organisms/forms/FormLogin';
import { FormRegister } from '@/components/organisms/forms/FormRegister';
import { useAuth } from '@/query/useAuth';

import { useModal, Modal } from '../../common/Modal';
import { LoginImageBlock } from '../LoginImageBlock';

export type LoginTextBlockProps = {
  className?: string;
};

const rootStyles = cntl`
  login-text-block
  space-y-[18px]
  text-justify
  shrink
`;

export const LoginTextBlock = ({ className }: LoginTextBlockProps) => {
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

  const { signIn, signUp } = useAuth();
  return (
    <div className={classNames(rootStyles, className)}>
      <p>JOIN THE LIVE STREAMING REVOLUTION</p>
      <p className="text-4xl lg:text-6xl  font-extrabold">
        <b className="text-[#1E4258]">YOUR </b>
        <b className="dark:text-white text-primary">MESSAGE</b>
        <b className="text-[#1E4258]">, </b>
      </p>
      <p className="text-4xl lg:text-6xl  font-extrabold">
        <b className="text-[#1E4258]">YOUR </b>
        <b className="dark:text-white text-primary">WORLD</b>
        <b className="text-[#1E4258]">, </b>
      </p>
      <p className="text-4xl lg:text-6xl  font-extrabold">
        <b className="text-[#1E4258]">YOUR </b>
        <b className="dark:text-white text-primary">WAY</b>
        <b className="text-[#1E4258]">, </b>
      </p>
      <p className="text-xl rounded-[5px] p-8 text-center font-bold bg-[#1E4258] text-white">
        ABSOLUTELY FREE DURING ALPHA !
      </p>
      <p className="lg:hidden">
        <div className="mt-20">
          <LoginImageBlock></LoginImageBlock>
        </div>
      </p>
      <p>
        Soma Cafe is social media without muzzle – if your content isn’t
        illegal, you will not be hounded, hidden, or canceled.
      </p>
      <p>
        The intellectual and financial benefits of Soma Cafe will not be meted
        out to the few who hold the ‘correct’ political, religious, or social
        affiliations.
      </p>
      <p>
        Livestream to multiple platforms, seamlessly linking your live content
        to your other social media accounts!
      </p>
      <Button
        category="newprimary"
        onClick={openRegisterModal}
        className="mb-24 w-1/2"
      >
        Start for Free
      </Button>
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
        header="START FOR FREE"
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
    </div>
  );
};
