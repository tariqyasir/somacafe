import { ReactNode } from 'react';

import IconHelpCenter from '@/assets/icons/help-center.svg';
import { Title } from '@/components/atoms/common/Title';
import { BaseLayout } from '@/components/layout/BaseLayout';
import { CmsLayout } from '@/components/layout/CmsLayout';
import { Meta } from '@/components/layout/Meta';
import { CMSLastUpdated } from '@/components/organisms/common/CMSLastUpdated';
import { BlockHelpCenterCategories } from '@/components/organisms/helpcenter/BlockHelpCenterCategories';
import { BlockHelpCenterContactUs } from '@/components/organisms/helpcenter/BlockHelpCenterContactUs';

export type HelpCenterCategoryScreenProps = {
  className?: string;
  children?: string | ReactNode;
  isAuth: boolean;
};

export const HelpCenterCategoryScreen = ({
  children = <BlockHelpCenterContactUs />,
  isAuth,
}: HelpCenterCategoryScreenProps) => {
  if (isAuth) {
    return (
      <BaseLayout
        title="Help center / Category"
        isChildrenBlur
        meta={<Meta title="Help Center" description="Help Center page" />}
      >
        <Title icon={<IconHelpCenter />} className="mb-8">
          Help Center
        </Title>
        <CMSLastUpdated />
        <BlockHelpCenterCategories />
      </BaseLayout>
    );
  }

  return (
    <CmsLayout>
      <Title icon={<IconHelpCenter />} className="mb-8">
        Help Center
      </Title>
      <CMSLastUpdated />
      {children}
    </CmsLayout>
  );
};
