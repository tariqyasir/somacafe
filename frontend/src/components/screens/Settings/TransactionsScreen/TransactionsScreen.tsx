import IconPayments from '@/assets/icons/payments.svg';
import { Meta } from '@/components/layout/Meta';
import { SettingsLayout } from '@/components/layout/SettingsLayout';

export const TransactionsScreen = () => {
  return (
    <SettingsLayout
      meta={
        <Meta
          title="Transaction Statement"
          description="Transaction Statement"
        />
      }
      icon={<IconPayments />}
      title="Transaction Statement"
      active="transactions"
    >
      Transaction Statements Coming Soon...
    </SettingsLayout>
  );
};

export default TransactionsScreen;
