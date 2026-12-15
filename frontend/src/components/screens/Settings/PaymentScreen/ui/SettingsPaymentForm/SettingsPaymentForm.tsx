import classNames from 'classnames';
import cntl from 'cntl';
import { Formik, Form } from 'formik';

import IconSomaCoins from '@/assets/icons/payments.svg';
import IconSomaBalance from '@/assets/icons/soma.svg';
import { Button } from '@/components/atoms/buttons/Button';
import { Title } from '@/components/atoms/common/Title';
import { FormikRadioBoxPaymentTiers } from '@/components/atoms/forms/Radiobox/RadioBoxPaymentTiers/FormikRadioBoxPaymentTiers';
import { SettingsHorizontalLine } from '@/components/atoms/typography/SettingsHorizontalLine';

export type SettingsPaymentFormProps = {
  className?: string;
  onSubmit?: (values: any) => void;
  initialValues?: SettingsPaymentFormValuesProps;
};

export type SettingsPaymentFormValuesProps = {
  mentions: boolean;
};

const rootStyles = cntl`
  settings-payment-form
  
`;

export const SettingsPaymentForm = ({
  className,
  initialValues,
  onSubmit,
}: SettingsPaymentFormProps) => {
  function handleFormikSubmit(values: any) {
    if (onSubmit) {
      onSubmit(values);
    }
  }

  return (
    <Formik
      initialValues={
        initialValues || {
          mentions: false,
        }
      }
      enableReinitialize
      onSubmit={handleFormikSubmit}
    >
      {({ handleSubmit }) => (
        <Form className={classNames(rootStyles, className)}>
          <div className="hidden lg:flex justify-start items-center border-b border-white/50 dark:border-dark/50 p-[16px] w-full">
            <Title icon={<IconSomaCoins />}>Buy Somas</Title>
          </div>
          <div className="lg:p-16 space-y-24">
            <div className="w-full">
              Buy <b className="text-primary font-bold">Somas</b> to support
              creators on the app and to register for live streaming.
            </div>

            <SettingsHorizontalLine />

            <div className="w-full">
              <Title icon={<IconSomaBalance />}>
                Current Soma Balance{' '}
                <b className="text-primary font-bold"> 200</b>
              </Title>
            </div>
            <div className="flex flex-row w-full justify-between">
              <div>
                <FormikRadioBoxPaymentTiers
                  onChange={() => handleSubmit()}
                  className=""
                  name={'5'}
                  value={'5'}
                  id={'5'}
                  checked
                />
              </div>
              <div>
                <FormikRadioBoxPaymentTiers
                  onChange={() => handleSubmit()}
                  className=""
                  name={'10'}
                  value={'10'}
                  id={'10'}
                  checked
                />
              </div>
              <div>
                <FormikRadioBoxPaymentTiers
                  onChange={() => handleSubmit()}
                  className=""
                  name={'20'}
                  value={'20'}
                  id={'20'}
                  checked
                />
              </div>
              <div>
                <FormikRadioBoxPaymentTiers
                  onChange={() => handleSubmit()}
                  className=""
                  name={'50'}
                  value={'50'}
                  id={'50'}
                  checked
                />
              </div>
              <div>
                <FormikRadioBoxPaymentTiers
                  onChange={() => handleSubmit()}
                  className=""
                  name={'100'}
                  value={'100'}
                  id={'100'}
                  checked
                />
              </div>
            </div>

            <div className="flex items-center space-x-[8px] w-full py-[16px]">
              <Button className="rounded-xl" iconBefore={<IconSomaCoins />}>
                Buy Somas
              </Button>
            </div>
          </div>
        </Form>
      )}
    </Formik>
  );
};
