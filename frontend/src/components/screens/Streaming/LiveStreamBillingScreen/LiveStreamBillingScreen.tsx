import { Meta } from '@/components/layout/Meta';
import { StreamingLayout } from '@/components/layout/StreamingLayout';
import { StreamBillingForm } from '@/components/organisms/Streaming/StreamBillingForm/StreamBillingForm';

export const LiveStreamBillingScreen = () => {
  return (
    <StreamingLayout
      meta={<Meta title="Stream Billing" description="Stream Billing" />}
    >
      <StreamBillingForm />
    </StreamingLayout>
  );
};
