import { Meta } from '@/components/layout/Meta';
import {
  StreamingLayout,
  StreamingLayoutInnerWithNavigation,
} from '@/components/layout/StreamingLayout';
import { StreamPaymentsForm } from '@/components/organisms/Streaming/StreamPaymentsForm';

export const LiveStreamPaymentScreen = () => {
  return (
    <StreamingLayout
      meta={<Meta title="Payment History" description="Payment History" />}
    >
      <StreamingLayoutInnerWithNavigation active="payments">
        <StreamPaymentsForm />
      </StreamingLayoutInnerWithNavigation>
    </StreamingLayout>
  );
};
