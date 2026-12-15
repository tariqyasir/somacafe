import { ReactNode } from 'react';

import IconHelpCenter from '@/assets/icons/help-center.svg';
import { Title } from '@/components/atoms/common/Title';
import { BaseLayout } from '@/components/layout/BaseLayout';
import { CmsLayout } from '@/components/layout/CmsLayout';
import { Meta } from '@/components/layout/Meta';
import { CMSLastUpdated } from '@/components/organisms/common/CMSLastUpdated';
import { BlockHelpCenterSettings } from '@/components/organisms/helpcenter/BlockHelpCenterSettings';

export type HelpCenterSettingsScreenProps = {
  className?: string;
  children?: string | ReactNode;
  isAuth: boolean;
};

export const HelpCenterSettingsScreen = ({
  children = <BlockHelpCenterSettings />,
  isAuth,
}: HelpCenterSettingsScreenProps) => {
  if (isAuth) {
    return (
      <BaseLayout
        title="Help center / Settings"
        isChildrenBlur
        meta={<Meta title="Help Center Settings" description="Settings page" />}
      >
        <Title icon={<IconHelpCenter />} className="mb-8">
          Help Center - Settings
        </Title>
        <CMSLastUpdated />

        <BlockHelpCenterSettings />
      </BaseLayout>
    );
  }

  return (
    <CmsLayout>
      <Title icon={<IconHelpCenter />} className="mb-8">
        Help Center - Settings
      </Title>
      <CMSLastUpdated />
      {children}
    </CmsLayout>
  );
};
