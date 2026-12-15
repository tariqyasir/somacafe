import { ReactNode } from 'react';

import { CMSPagesContentBlock } from '@/components/atoms/typography/CMSPagesContentBlock';
import { TitleCMSPages } from '@/components/atoms/typography/TitleCMSPages';
import { AuthLayout } from '@/components/layout/AuthLayout';
import { BaseLayout } from '@/components/layout/BaseLayout';
import { Meta } from '@/components/layout/Meta';
import { LoginImageBlock } from '@/components/molecules/blocks/LoginImageBlock';
import { BlockAboutUs } from '@/components/organisms/blocks/BlockAboutUs';

export type AboutUsScreenProps = {
  children?: string | ReactNode;
  isAuth: boolean;
};

export const AboutUsScreen = ({
  children = <BlockAboutUs />,
  isAuth,
}: AboutUsScreenProps) => {
  if (isAuth) {
    return (
      <BaseLayout
        title="About us"
        isChildrenBlur
        meta={<Meta title="About us" description="About us page" />}
      >
        <TitleCMSPages className="mb-8">About Us</TitleCMSPages>
        <CMSPagesContentBlock
          // eslint-disable-next-line react/no-children-prop
          children={
            'Welcome to Soma Cafe, where our mission is to foster a vibrant and open online community for people who cherish the principles of free expression and diverse perspectives.'
          }
        />
        <BlockAboutUs />
      </BaseLayout>
    );
  }

  return (
    <AuthLayout>
      <TitleCMSPages className="mb-8">About Us</TitleCMSPages>
      <CMSPagesContentBlock
        // eslint-disable-next-line react/no-children-prop
        children={
          'Welcome to Soma Café, where our mission is to foster a vibrant and open online community for people who cherish the principles of free expression and diverse perspectives.'
        }
      />
      <div className="w-full flex">
        <div className="lg:w-1/2">{children}</div>
        <div className="lg:w-1/2 w-full hidden sm:block">
          <LoginImageBlock></LoginImageBlock>
        </div>
      </div>
    </AuthLayout>
  );
};
