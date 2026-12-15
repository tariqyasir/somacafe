import { Meta } from '@/components/layout/Meta';
import { SettingsLayout } from '@/components/layout/SettingsLayout';

export type MemberTipSetupScreenProps = {
  className?: string;
};

export const MemberTipSetupScreen = () => {
  return (
    <SettingsLayout
      meta={<Meta title="My Member Tips" description="My Member Tips" />}
      active="membertips"
    >
      To receive tips Coming Soon...
    </SettingsLayout>
  );
};

export default MemberTipSetupScreen;
