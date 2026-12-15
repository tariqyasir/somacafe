import classNames from 'classnames';
import cntl from 'cntl';

import { Button } from '@/components/atoms/buttons/Button';
import { Title } from '@/components/atoms/common/Title';
import paths from '@/utils/constants/paths.constants';

import { useModal, Modal } from '../../common/Modal';
import { AddNewCardForm } from '../../forms/AddNewCardForm';

export type PaymentMethodProps = {
  className?: string;
  isCardExist: boolean;
};

const rootStyles = cntl`
  payment-method
  border-2
  border-primary
  rounded-xl
  p-[24px]
  w-full
  space-y-[16px]
`;

export const PaymentMethod = ({
  className,

  isCardExist,
}: PaymentMethodProps) => {
  const { isOpen, closeModal, openModal } = useModal();
  return (
    <div className={classNames(rootStyles, className)}>
      <div className="flex flex-row w-full justify-between">
        <div>
          <div>
            <Title>Payment</Title>
          </div>
          <div>{isCardExist ? 'Payment Method' : 'No payment method'}</div>
        </div>

        <div>
          <Button
            to={paths.streambilling}
            className="rounded-xl"
            onClick={openModal}
          >
            Add new card
          </Button>
        </div>
      </div>
      <Modal onClose={closeModal} header="Add New Card" isOpen={isOpen}>
        <AddNewCardForm
          // eslint-disable-next-line func-names
          onSubmit={function (): void {
            throw new Error('Function not implemented.');
          }}
        />
      </Modal>
    </div>
  );
};
