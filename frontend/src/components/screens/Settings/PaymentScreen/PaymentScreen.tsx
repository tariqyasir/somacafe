import { Meta } from '@/components/layout/Meta';
import { SettingsLayout } from '@/components/layout/SettingsLayout';
import { SettingsPaymentForm } from '@/components/screens/Settings/PaymentScreen/ui/SettingsPaymentForm';

export type PaymentScreenProps = {
  className?: string;
};

export const PaymentScreen = () => {
  return (
    <SettingsLayout
      meta={<Meta title="Coin Payments" description="Coin Payments" />}
      active="payments"
      title="Coin Payments"
    >
      <SettingsPaymentForm />
    </SettingsLayout>
  );
};

export default PaymentScreen;
