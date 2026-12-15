import { ThemeToggler } from '@/components/atoms/buttons/ThemeToggler';
import { Meta } from '@/components/layout/Meta';
import { SettingsLayout } from '@/components/layout/SettingsLayout';

export const MyStyleScreen = () => {
  return (
    <SettingsLayout
      meta={<Meta title="Soma Style" description="Soma Style" />}
      active="mystyle"
      title="My Soma Styles"
    >
      <ThemeToggler className="mb-[16px]" />

      <img
        src={'/assets/images/helpcenter/lightdark.jpg'}
        alt="Light Dark Mode"
        className="rounded-[15px] w-full border border-primary shadow-xl shadow-grey"
      />
    </SettingsLayout>
  );
};

export default MyStyleScreen;
