import { ReactNode } from 'react';

import IconHelpCenter from '@/assets/icons/help-center.svg';
import { Title } from '@/components/atoms/common/Title';
import { BaseLayout } from '@/components/layout/BaseLayout';
import { CmsLayout } from '@/components/layout/CmsLayout';
import { Meta } from '@/components/layout/Meta';
import { CMSLastUpdated } from '@/components/organisms/common/CMSLastUpdated';
import { BlockHelpCenterPosting } from '@/components/organisms/helpcenter/BlockHelpCenterPosting';

export type HelpCenterPostingScreenProps = {
  className?: string;
  children?: string | ReactNode;
  isAuth: boolean;
};

export const HelpCenterPostingScreen = ({
  children = <BlockHelpCenterPosting />,
  isAuth,
}: HelpCenterPostingScreenProps) => {
  if (isAuth) {
    return (
      <BaseLayout
        title="Help center / Posting"
        isChildrenBlur
        meta={<Meta title="Help Center Posting" description="Posting page" />}
      >
        <Title icon={<IconHelpCenter />} className="mb-8">
          Help Center - Posting
        </Title>
        <CMSLastUpdated />

        <BlockHelpCenterPosting />
      </BaseLayout>
    );
  }

  return (
    <CmsLayout>
      <Title icon={<IconHelpCenter />} className="mb-8">
        Help Center - Posting
      </Title>
      <CMSLastUpdated />
      {children}
    </CmsLayout>
  );
};
