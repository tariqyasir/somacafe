import { Meta } from '@/components/layout/Meta';
import {
  StreamingLayout,
  StreamingLayoutInnerWithNavigation,
} from '@/components/layout/StreamingLayout';
import { StreamHomeScreen } from '@/components/organisms/Streaming/StreamHomeScreen';

export const LiveStreamHomeScreen = () => {
  return (
    <StreamingLayout
      meta={
        <Meta
          title="Live Stream Home Page"
          description="Live Stream Home Page"
        />
      }
    >
      <StreamingLayoutInnerWithNavigation active="home">
        <StreamHomeScreen />
      </StreamingLayoutInnerWithNavigation>
    </StreamingLayout>
  );
};
