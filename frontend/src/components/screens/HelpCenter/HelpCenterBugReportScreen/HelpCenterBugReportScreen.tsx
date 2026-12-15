import { ReactNode } from 'react';

import IconHelpCenter from '@/assets/icons/help-center.svg';
import { Title } from '@/components/atoms/common/Title';
import { BaseLayout } from '@/components/layout/BaseLayout';
import { CmsLayout } from '@/components/layout/CmsLayout';
import { Meta } from '@/components/layout/Meta';
import { CMSLastUpdated } from '@/components/organisms/common/CMSLastUpdated';
import { BlockHelpCenterReportingBugs } from '@/components/organisms/helpcenter/BlockHelpCenterReportingBugs';

export type HelpCenterBugReportScreenProps = {
  className?: string;
  children?: string | ReactNode;
  isAuth: boolean;
};

export const HelpCenterBugReportScreen = ({
  children = <BlockHelpCenterReportingBugs />,
  isAuth,
}: HelpCenterBugReportScreenProps) => {
  if (isAuth) {
    return (
      <BaseLayout
        title="Help center / Bug report"
        isChildrenBlur
        meta={
          <Meta
            title="Help Center Bug Reporting"
            description="Bug Reporting page"
          />
        }
      >
        <Title icon={<IconHelpCenter />} className="mb-8">
          Help Center - Bug Reporting
        </Title>
        <CMSLastUpdated />

        <BlockHelpCenterReportingBugs />
      </BaseLayout>
    );
  }

  return (
    <CmsLayout>
      <Title icon={<IconHelpCenter />} className="mb-8">
        Help Center - Bug Reporting
      </Title>
      <CMSLastUpdated />
      {children}
    </CmsLayout>
  );
};
