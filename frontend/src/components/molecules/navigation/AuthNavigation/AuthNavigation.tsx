import clsx from 'classnames';
import cntl from 'cntl';
import { useRouter } from 'next/router';

import IconAboutUs from '@/assets/icons/about-us.svg';
import IconSales from '@/assets/icons/bill-icon.svg';
import IconCopyright from '@/assets/icons/copyright-content-icon.svg';
import IconAffiliate from '@/assets/icons/distributor-icon.svg';
import IconCAPrivacy from '@/assets/icons/file-secure-icon.svg';
import IconHelpCenter from '@/assets/icons/help-center.svg';
// import IconHelpCenter from '@/assets/icons/info-2.svg';
import IconPrivacyPolicy from '@/assets/icons/private-policy.svg';
import IconTermsOfServices from '@/assets/icons/terms-of-service.svg';
import { ButtonNavigation } from '@/components/atoms/buttons/ButtonNavigation';
import paths from '@/utils/constants/paths.constants';

export type Props = {
  className?: string;
  isVertical?: boolean;
};

const rootStyles = cntl`
  auth-navigation
  flex
  justify-between
`;

export const AuthNavigation = ({ className, isVertical }: Props) => {
  const { pathname } = useRouter();

  return (
    <div
      className={clsx(
        rootStyles,
        isVertical
          ? 'flex-col items-start space-y-16'
          : 'flex-col items-start space-y-16 md:flex-row md:space-y-0 md:items-center md:space-x-16',
        className
      )}
    >
      <div className="space-y-16">
        <ButtonNavigation
          isActive={pathname.includes(paths.aboutUs)}
          to={paths.aboutUs}
          icon={<IconAboutUs />}
        >
          About Us
        </ButtonNavigation>
        <ButtonNavigation
          isActive={pathname.includes(paths.copyright)}
          to={paths.copyright}
          icon={<IconCopyright />}
        >
          Copyright Policy
        </ButtonNavigation>
        <ButtonNavigation
          isActive={pathname.includes(paths.affiliate)}
          to={paths.affiliate}
          icon={<IconAffiliate />}
        >
          Affiliate Agreement
        </ButtonNavigation>
        {/* <ButtonNavigation icon={<IconHelpCenter />}>Help Center</ButtonNavigation> */}
        <ButtonNavigation
          isActive={pathname.includes(paths.helpcentercategory)}
          to={paths.helpcentercategory}
          icon={<IconHelpCenter />}
        >
          Help Center
        </ButtonNavigation>
      </div>
      <div className={clsx('space-y-16', { 'pt-[16px]': isVertical })}>
        <ButtonNavigation
          isActive={pathname.includes(paths.termsOfService)}
          to={paths.termsOfService}
          icon={<IconTermsOfServices />}
        >
          Terms of Service
        </ButtonNavigation>
        <ButtonNavigation
          isActive={pathname.includes(paths.termsofsale)}
          to={paths.termsofsale}
          icon={<IconSales />}
        >
          Terms of Sale
        </ButtonNavigation>
        <ButtonNavigation
          isActive={pathname.includes(paths.privacyPolicy)}
          to={paths.privacyPolicy}
          icon={<IconPrivacyPolicy />}
        >
          Privacy Policy
        </ButtonNavigation>
        <ButtonNavigation
          isActive={pathname.includes(paths.californiaprivacypolicy)}
          to={paths.californiaprivacypolicy}
          icon={<IconCAPrivacy />}
        >
          California Privacy Policy
        </ButtonNavigation>
      </div>
    </div>
  );
};

export default AuthNavigation;
