import { Meta } from '@/components/layout/Meta';
import { SettingsLayout } from '@/components/layout/SettingsLayout';
import { PrivacySafetySettingsNavigation } from '@/components/molecules/navigation/PrivacySafetySettingsNavigation';

export const PrivacySettingsScreen = () => {
  return (
    <SettingsLayout
      meta={<Meta title="Privacy & Safety" description="Privacy & Safety" />}
      active="privacy"
      title="Privacy and Safety"
    >
      <PrivacySafetySettingsNavigation />
    </SettingsLayout>
  );
};

export default PrivacySettingsScreen;
