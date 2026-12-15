import classNames from 'classnames';
import cntl from 'cntl';

import IconQuestion from '@/assets/icons/question.svg';
import { Button } from '@/components/atoms/buttons/Button';
import { ButtonIcon } from '@/components/atoms/buttons/ButtonIcon';
import { BlockPaymentMethods } from '@/components/molecules/blocks/BlockPaymentMethods/BlockPaymentMethods';
import { Dropdown } from '@/components/molecules/common/Dropdown';
import { Modal, useModal } from '@/components/molecules/common/Modal';
import { PaymentPlan } from '@/components/molecules/streaming/PaymentPlan';
import { PaymentPlanOptions } from '@/components/molecules/streaming/PaymentPlanOptions';
import paths from '@/utils/constants/paths.constants';

export type PaymentPlanOptionsFormProps = {
  className?: string;
};

const rootStyles = cntl`
payment-plan-options-form
w-full
`;

export const PaymentPlanOptionsForm = ({
  className,
}: PaymentPlanOptionsFormProps) => {
  const { isOpen, closeModal, openModal } = useModal();
  return (
    <div className={classNames(rootStyles, className)}>
      <div className="flex w-full justify-between">
        <div>
          <Button
            to={paths.streambilling}
            className="rounded-xl"
            onClick={openModal}
          >
            Change Plan
          </Button>
        </div>
      </div>
      <Modal
        maxWidth={1580}
        onClose={closeModal}
        header="Select your plan"
        isOpen={isOpen}
      >
        <div className="flex w-full justify-center space-x-16 p-[24px] lg:p-[24px] bg-gradient-to-r from-white to-white-darken-2 border-2 border-primary rounded-xl dark:bg-gradient-to-r dark:from-dark dark:to-black">
          <div className="text-[18px] font-bold text-primary">Monthly</div>
        </div>
        <div className="lg:flex w-full justify-between pt-[24px] lg:space-x-[16px] spaxe-y-[16px]">
          <div>
            <PaymentPlanOptions
              id={'1'}
              // eslint-disable-next-line func-names
              onChange={function (): void {
                throw new Error('Function not implemented.');
              }}
              // eslint-disable-next-line react/no-children-prop
              children={
                <PaymentPlan
                  isSomaadvertising={false}
                  plan={'Free'}
                  videostorage={'10 GB'}
                  bandwidth={'25 GB'}
                  multistream={'Youtube'}
                  onscreenguest={'1'}
                  isSomabranding={false}
                  isTipping={false}
                  isOverlays={false}
                  isLivechat={false}
                  isAddtag={false}
                  monthly={0}
                  yearly={0}
                  isMonthly={true}
                />
              }
            />
          </div>
          <div>
            <PaymentPlanOptions
              id={'1'}
              // eslint-disable-next-line func-names
              onChange={function (): void {
                throw new Error('Function not implemented.');
              }}
              // eslint-disable-next-line react/no-children-prop
              children={
                <PaymentPlan
                  isSomaadvertising={true}
                  plan={'Basic'}
                  videostorage={'100 GB'}
                  bandwidth={'250 GB'}
                  multistream={'YT, Dlive, Twitch Multistream'}
                  onscreenguest={'2'}
                  isSomabranding={true}
                  isTipping={true}
                  isOverlays={true}
                  isLivechat={true}
                  isAddtag={true}
                  monthly={25}
                  yearly={300}
                  isMonthly={true}
                />
              }
            />
          </div>{' '}
          <div>
            <PaymentPlanOptions
              id={'1'}
              // eslint-disable-next-line func-names
              onChange={function (): void {
                throw new Error('Function not implemented.');
              }}
              // eslint-disable-next-line react/no-children-prop
              children={
                <PaymentPlan
                  isSomaadvertising={true}
                  plan={'Starter'}
                  videostorage={'250 GB'}
                  bandwidth={'1 TB'}
                  multistream={'YT, Dlive, Twitch Multistream + 1RTMP'}
                  onscreenguest={'3'}
                  isSomabranding={true}
                  isTipping={true}
                  isOverlays={true}
                  isLivechat={true}
                  isAddtag={true}
                  monthly={50}
                  yearly={600}
                  isMonthly={true}
                />
              }
            />
          </div>{' '}
          <div>
            <PaymentPlanOptions
              id={'1'}
              // eslint-disable-next-line func-names
              onChange={function (): void {
                throw new Error('Function not implemented.');
              }}
              // eslint-disable-next-line react/no-children-prop
              children={
                <PaymentPlan
                  isSomaadvertising={true}
                  plan={'Team'}
                  videostorage={'1 TB'}
                  bandwidth={'4 TB'}
                  multistream={'YT, Dlive, Twitch Multistream + 2RTMP'}
                  onscreenguest={'Unlimited'}
                  isSomabranding={true}
                  isTipping={true}
                  isOverlays={true}
                  isLivechat={true}
                  isAddtag={true}
                  monthly={100}
                  yearly={960}
                  isMonthly={true}
                />
              }
            />
          </div>{' '}
          <div>
            <PaymentPlanOptions
              id={'1'}
              // eslint-disable-next-line func-names
              onChange={function (): void {
                throw new Error('Function not implemented.');
              }}
              // eslint-disable-next-line react/no-children-prop
              children={
                <PaymentPlan
                  isSomaadvertising={true}
                  plan={'Business'}
                  videostorage={'5 TB'}
                  bandwidth={'20 TB'}
                  multistream={'T, Dlive, Twitch Multistream + 4RTMP'}
                  onscreenguest={'Unlimited'}
                  isSomabranding={true}
                  isTipping={true}
                  isOverlays={true}
                  isLivechat={true}
                  isAddtag={true}
                  monthly={500}
                  yearly={4800}
                  isMonthly={true}
                />
              }
            />
          </div>{' '}
          <div>
            <PaymentPlanOptions
              id={'1'}
              // eslint-disable-next-line func-names
              onChange={function (): void {
                throw new Error('Function not implemented.');
              }}
              // eslint-disable-next-line react/no-children-prop
              children={
                <PaymentPlan
                  isSomaadvertising={true}
                  plan={'Professional'}
                  videostorage={'15 TB'}
                  bandwidth={'50 TB'}
                  multistream={'T, Dlive, Twitch Multistream + 8RTMP'}
                  onscreenguest={'Unlimited'}
                  isSomabranding={true}
                  isTipping={true}
                  isOverlays={true}
                  isLivechat={true}
                  isAddtag={true}
                  monthly={1000}
                  yearly={9600}
                  isMonthly={true}
                />
              }
            />
          </div>
        </div>
        <div className="flex flex-row w-full justify-center space-x-16 p-[12px] items-center">
          <div>All prices are in USD.</div>
          <div className="text-[18px] font-bold text-white">
            <Dropdown
              className="justify-center items-center"
              minWidth={400}
              maxWidth={400}
              trigger={
                <ButtonIcon
                  className="justify-end"
                  icon={
                    <IconQuestion className="w-[16px] h-[16px] fill-primary dark:fill-white" />
                  }
                />
              }
            >
              <div className="w-full dark:bg-dark-lighten bg-white-darken p-16 space-y-16 dark:bg-gradient-to-r dark:from-dark dark:to-black bg-gradient-to-r from-white to-white-darken-2">
                <div className="justify-center items-center">
                  <IconQuestion className="w-[32px] h-[32px] fill-primary items-center justify-center" />
                </div>
                <div className="dark:text-white text-dark">
                  <p>All transactions on Soma.Cafe are in US Dollar Only</p>
                </div>
              </div>
            </Dropdown>
          </div>
        </div>
        <BlockPaymentMethods className="pb-[40px]" align="center" />
      </Modal>
    </div>
  );
};
