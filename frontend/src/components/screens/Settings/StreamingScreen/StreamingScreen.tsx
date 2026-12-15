import { Meta } from '@/components/layout/Meta';
import { SettingsLayout } from '@/components/layout/SettingsLayout';

export const StreamingScreen = () => {
  return (
    <SettingsLayout
      meta={
        <Meta
          title="Live Streaming Settings"
          description="Live Streaming Settings"
        />
      }
      active="streaming"
    >
      Live Streaming Setup Coming Soon...
    </SettingsLayout>
  );
};

export default StreamingScreen;
