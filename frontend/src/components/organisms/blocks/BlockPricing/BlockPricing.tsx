import { ReactNode } from 'react';

import classNames from 'classnames';
import cntl from 'cntl';

import { Button } from '@/components/atoms/buttons/Button';
import { Modal, useModal } from '@/components/molecules/common/Modal';
import { useAuth } from '@/query/useAuth';

import { FormRegister } from '../../forms/FormRegister';

export type BlockPricingProps = {
  className?: string;
  children?: string | ReactNode;
};

const rootStyles = cntl`
  block-pricing
  space-y-[14px]
  w-full
  
`;

export const BlockPricing = ({ className }: BlockPricingProps) => {
  const {
    isOpen: isOpenRegisterModal,
    closeModal: closeRegisterModal,
    openModal: openRegisterModal,
  } = useModal();

  const { signUp } = useAuth();
  return (
    <div className={classNames(rootStyles, className)}>
      <div className="bg-[#1E4258] rounded-[5px] p-18 text-white font-bold">
        Alpha Access - Completely Free!
      </div>
      <div className="text-justify">
        During our alpha phase, we are excited to offer you full access to Soma
        Cafe&apos;s innovative chat and video platform at absolutely no cost.
        Embrace this opportunity to explore and experience our services as we
        continue to enhance our offerings.
      </div>
      <div>With the alpha release, you can:</div>
      <div>
        <ul
          role="list"
          className="marker:text-primary list-disc pl-5 space-y-3 text-white"
        >
          <li>Engage in lively discussions on our platform;</li>
          <li>Seamlessly navigate through our user-friendly interface;</li>
          <li>Participate in alpha and alpha testing phases;</li>
          <li>Stream your content across multiple platforms.</li>
        </ul>
      </div>
      <div className="text-justify">
        As we evolve, we&apos;ll introduce diverse plans tailored to meet your
        needs. Take advantage of this free alpha period and provide us with your
        invaluable feedback. Your input will help shape the future of Soma Cafe.
      </div>
      <div className="text-justify">
        Stay tuned for our forthcoming pricing plans and enjoy your free access
        to Soma Cafe during our alpha phase.
      </div>
      <div>
        <Button
          category="startforfree"
          onClick={openRegisterModal}
          className="mb-24"
        >
          Start for Free
        </Button>
      </div>
      <Modal
        onClose={closeRegisterModal}
        header="Start for Free"
        isOpen={isOpenRegisterModal}
      >
        <FormRegister onSubmit={signUp} />
      </Modal>
    </div>
  );
};
