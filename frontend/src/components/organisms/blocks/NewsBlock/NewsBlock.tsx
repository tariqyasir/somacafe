import { ReactNode } from 'react';

import classNames from 'classnames';
import cntl from 'cntl';

import { Button } from '@/components/atoms/buttons/Button';
import { NewsImage } from '@/components/atoms/common/NewsImage';
import { BlockNewsContent } from '@/components/molecules/blocks/BlockNewsContent';
import { Modal, useModal } from '@/components/molecules/common/Modal';
import { FormLogin } from '@/components/organisms/forms/FormLogin';
import { useAuth } from '@/query/useAuth';

import { FormRegister } from '../../forms/FormRegister';

export type NewsBlockProps = {
  className?: string;
  children?: string | ReactNode;
};

const rootStyles = cntl`
  news-block
  rounded-[5px]
  space-y-[24px]

`;

export const NewsBlock = ({ className }: NewsBlockProps) => {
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
      <div className="lg:flex dark:bg-slate-700 bg-white">
        <div>
          <BlockNewsContent // eslint-disable-next-line react/no-children-prop
            children={
              <>
                <div className="dark:text-white text-dark">Dec 18, 2023</div>
                <div className="text-primary font-bold">
                  Alpha Testing Opportunity
                </div>
                <div className="dark:text-white text-dark">
                  We&apos;re inviting enthusiasts and early adopters to join our
                  alpha testing group. If you&apos;re eager to be part of this
                  exclusive circle and explore our livestreaming feature
                  firsthand, Just create a Soma account using the Start for Free
                  page.
                  <div>
                    <Button
                      category="primary"
                      onClick={openRegisterModal}
                      className="mb-24 w-1/3"
                    >
                      Start for Free
                    </Button>
                  </div>
                </div>
              </>
            }
          />
        </div>
        <div className="">
          <NewsImage
            // eslint-disable-next-line react/no-children-prop
            children={
              <img
                src={'/assets/images/39.png'}
                alt="Streaming"
                className="relative bg-center bg-cover rounded-r-lg h-[173px] w-full before:absolute before:top-0 before:left-0  before:w-full before:h-full  flex items-center justify-center"
              />
            }
          />
        </div>
      </div>
      <div className="lg:flex dark:bg-slate-700 bg-white">
        <div>
          <BlockNewsContent // eslint-disable-next-line react/no-children-prop
            children={
              <>
                <div className="dark:text-white text-dark">Nov 30, 2023</div>
                <div className="text-primary font-bold">Coming Soon</div>
                <div className="dark:text-white text-dark">
                  We&apos;re working diligently to bring this and other
                  innovative features to you. Stay tuned as we prepare to launch
                  the beta version shortly. Get ready to explore the
                  possibilities and unleash your creativity with Soma
                  Cafe&apos;s livestreaming experience!
                </div>
              </>
            }
          />
        </div>
        <div className="">
          <NewsImage
            // eslint-disable-next-line react/no-children-prop
            children={
              <img
                src={'/assets/images/38.png'}
                alt="Streaming"
                className="relative bg-center bg-cover rounded-r-lg h-[173px] w-full before:absolute before:top-0 before:left-0  before:w-full before:h-full  flex items-center justify-center"
              />
            }
          />
        </div>
      </div>
      <div className="lg:flex dark:bg-slate-700 bg-white">
        <div>
          <BlockNewsContent // eslint-disable-next-line react/no-children-prop
            children={
              <>
                <div className="dark:text-white text-dark">Oct 30, 2023</div>
                <div className="text-primary font-bold">
                  Exciting News: Soma Cafe Introduces Livestreaming with WebRTC
                  and RTMP!
                </div>
                <div className="dark:text-white text-dark">
                  Soma Cafe is thrilled to announce the upcoming launch of our
                  livestreaming feature utilizing WebRTC and RTMP technologies.
                  This addition will revolutionize your digital experience,
                  allowing seamless and high-quality livestreaming directly on
                  our platform.
                </div>
              </>
            }
          />
        </div>
        <div className="">
          <NewsImage
            // eslint-disable-next-line react/no-children-prop
            children={
              <img
                src={'/assets/images/37.png'}
                alt="Streaming"
                className="relative bg-center bg-cover rounded-r-lg h-[173px] w-full before:absolute before:top-0 before:left-0  before:w-full before:h-full  flex items-center justify-center"
              />
            }
          />
        </div>
      </div>
      <div className="lg:flex dark:bg-slate-700 bg-white">
        <div>
          <BlockNewsContent // eslint-disable-next-line react/no-children-prop
            children={
              <>
                <div className="dark:text-white text-dark">July 30, 2023</div>
                <div className="text-primary font-bold">
                  Integrated Social Media Sharing
                </div>
                <div className="dark:text-white text-dark">
                  Our livestreaming feature is seamlessly integrated with
                  various social media platforms. With Soma Cafe, you&apos;ll
                  have the power to multi-stream your content effortlessly
                  across platforms like YouTube, Rumble, Twitch, Twitter, and
                  more, expanding your reach and audience engagement.
                </div>
              </>
            }
          />
        </div>
        <div className="">
          <NewsImage
            // eslint-disable-next-line react/no-children-prop
            children={
              <img
                src={'/assets/images/36.png'}
                alt="Streaming"
                className="relative bg-center bg-cover rounded-r-lg h-[173px] w-full before:absolute before:top-0 before:left-0  before:w-full before:h-full  flex items-center justify-center"
              />
            }
          />
        </div>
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
    </div>
  );
};
