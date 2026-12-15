import { Meta } from '@/components/layout/Meta';
import { SettingsLayout } from '@/components/layout/SettingsLayout';
import { FormChangePassword } from '@/components/organisms/forms/FormChangePassword';

export const YourAccountScreen = () => {
  return (
    <SettingsLayout
      meta={<Meta title="Account Settings" description="Account Settings" />}
      active="account"
      title="Your Account"
    >
      <FormChangePassword />
    </SettingsLayout>
  );
};

export default YourAccountScreen;
