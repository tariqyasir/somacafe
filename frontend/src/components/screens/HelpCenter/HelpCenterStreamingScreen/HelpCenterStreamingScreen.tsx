import { ReactNode } from 'react';

import IconHelpCenter from '@/assets/icons/help-center.svg';
import { Title } from '@/components/atoms/common/Title';
import { BaseLayout } from '@/components/layout/BaseLayout';
import { CmsLayout } from '@/components/layout/CmsLayout';
import { Meta } from '@/components/layout/Meta';
import { CMSLastUpdated } from '@/components/organisms/common/CMSLastUpdated';
import { BlockHelpCenterStreaming } from '@/components/organisms/helpcenter/BlockHelpCenterStreaming';

export type HelpCenterStreamingScreenProps = {
  className?: string;
  children?: string | ReactNode;
  isAuth: boolean;
};

export const HelpCenterStreamingScreen = ({
  children = <BlockHelpCenterStreaming />,
  isAuth,
}: HelpCenterStreamingScreenProps) => {
  if (isAuth) {
    return (
      <BaseLayout
        title="Help center / Streaming"
        isChildrenBlur
        meta={
          <Meta title="Help Center Streaming" description="Streaming page" />
        }
      >
        <Title icon={<IconHelpCenter />} className="mb-8">
          Help Center - Streaming
        </Title>
        <CMSLastUpdated />

        <BlockHelpCenterStreaming />
      </BaseLayout>
    );
  }

  return (
    <CmsLayout>
      <Title icon={<IconHelpCenter />} className="mb-8">
        Help Center - Streaming
      </Title>
      <CMSLastUpdated />
      {children}
    </CmsLayout>
  );
};
