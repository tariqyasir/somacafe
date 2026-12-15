import classNames from 'classnames';
import cntl from 'cntl';

import { Button } from '@/components/atoms/buttons/Button';
import { Title } from '@/components/atoms/common/Title';
import paths from '@/utils/constants/paths.constants';

import { useModal, Modal } from '../../common/Modal';
import { PurchaseHoursForm } from '../PurchaseHoursForm';

export type PurchaseHoursProps = {
  className?: string;
};

const rootStyles = cntl`
purchase-hours
  border-2
  border-primary
  rounded-xl
  p-[24px]
  w-full
  space-y-[16px]
`;

export const PurchaseHours = ({ className }: PurchaseHoursProps) => {
  const { isOpen, closeModal, openModal } = useModal();
  return (
    <div className={classNames(rootStyles, className)}>
      <div className="flex flex-row w-full justify-between">
        <Title>Buy More Hours</Title>
        <div>
          <Button
            to={paths.streambilling}
            className="rounded-xl"
            onClick={openModal}
          >
            Buy Hours
          </Button>
        </div>
      </div>
      <Modal onClose={closeModal} header="Buy More Hours" isOpen={isOpen}>
        <div className="space-y-[24px]">
          <PurchaseHoursForm name={'5 Hours'} value={'10'} />
          <PurchaseHoursForm name={'10 Hours'} value={'20'} />
          <PurchaseHoursForm name={'25 Hours'} value={'50'} />
          <PurchaseHoursForm name={'50 Hours'} value={'100'} />
          <PurchaseHoursForm name={'100 Hours'} value={'200'} />
          <PurchaseHoursForm name={'155 Hours'} value={'300'} />
          <PurchaseHoursForm name={'255 Hours'} value={'500'} />
          <Button className="rounded-xl">Buy More Hours</Button>
        </div>
      </Modal>
    </div>
  );
};
