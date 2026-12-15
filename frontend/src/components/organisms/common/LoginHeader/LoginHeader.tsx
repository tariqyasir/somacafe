import { FunctionComponent, ReactNode, useState } from 'react';

import classNames from 'classnames';
import cntl from 'cntl';

import IconEllipsisMobileMenu from '@/assets/icons/burgermenu.svg';
import IconLogo from '@/assets/icons/logo-full.svg';
import IconLogoStream from '@/assets/icons/newlogo.svg';
import { Button } from '@/components/atoms/buttons/Button';
import { ThemeToggler } from '@/components/atoms/buttons/ThemeToggler';
import { Link } from '@/components/atoms/common/Link';
import { Dropdown } from '@/components/molecules/common/Dropdown';
import { LoginMobileNavigation } from '@/components/molecules/navigation/LoginMobileNavigation';
import paths from '@/utils/constants/paths.constants';

export type LoginHeaderProps = {
  className?: string;
  children?: string | ReactNode;
  onOpenLoginModal: () => void;
  onOpenRegisterModal: () => void;
  onOpenContactUsModal: () => void;
  onOpenPricingModal: () => void;
};

const rootStyles = cntl`
  login-header
  lg:h-[70px]
  h-[50px]
  w-full
  fixed
  top-0
  left-0
  lg:p-20
  z-40
  dark:bg-dark
  bg-white
`;

export const LoginHeader: FunctionComponent<LoginHeaderProps> = ({
  className,
  onOpenLoginModal,
  onOpenRegisterModal,
  onOpenContactUsModal,
  onOpenPricingModal,
}) => {
  const [openMenu, setOpenMenu] = useState(false);
  return (
    <div className={classNames(rootStyles, className)}>
      <div className="lg:flex w-full lg:space-x-48 hidden md:block">
        <div className="w-1/5">
          <Link to={paths.login} className="hidden lg:block">
            <IconLogoStream className="fill-current h-[20px] lg:h-[40px]" />
          </Link>
        </div>
        <div className="w-2/5 flex space-x-8 ">
          <Button category="loginmenulink" to={paths.aboutUs}>
            About
          </Button>
          <Button category="loginmenulink" onClick={onOpenPricingModal}>
            Pricing
          </Button>
          <Button category="loginmenulink" onClick={onOpenContactUsModal}>
            Contact
          </Button>
          <Button category="loginmenulink" to={paths.news}>
            News
          </Button>
          <Dropdown
            minWidth={200}
            maxWidth={400}
            trigger={<Button category="loginmenulink">Terms</Button>}
          >
            <div className="w-full bg-white p-16">
              <div>
                <div>
                  <Button category="logintermsdropdown" to={paths.copyright}>
                    Copyright Policy
                  </Button>
                </div>
                <div>
                  <Button category="logintermsdropdown" to={paths.affiliate}>
                    Affiliate Agreement
                  </Button>
                </div>
                <div>
                  <Button
                    category="logintermsdropdown"
                    to={paths.termsOfService}
                  >
                    Terms of Service
                  </Button>
                </div>
                <div>
                  <Button category="logintermsdropdown" to={paths.termsofsale}>
                    Terms of Sale
                  </Button>
                </div>
                <div>
                  <Button
                    category="logintermsdropdown"
                    to={paths.privacyPolicy}
                  >
                    Privacy Policy
                  </Button>
                </div>
                <div>
                  <Button
                    category="logintermsdropdown"
                    to={paths.californiaprivacypolicy}
                  >
                    California Privacy Policy
                  </Button>
                </div>
              </div>
            </div>
          </Dropdown>
        </div>
        <div className="w-2/5 flex space-x-16">
          <Button
            category="newlogin"
            onClick={onOpenLoginModal}
            className="mb-24"
          >
            Log in
          </Button>
          <Button
            category="startforfree"
            onClick={onOpenRegisterModal}
            className="mb-24"
          >
            Start for Free
          </Button>
          <ThemeToggler />
        </div>
      </div>
      <div className="flex w-full lg:hidden p-8">
        <div className="w-3/5">
          <IconLogo className="fill-current h-[40px]" />
        </div>
        <div className="w-1/5 justify-content-end">
          <ThemeToggler className="mx-8" />
        </div>
        <div className="w-1/5">
          <Button
            className="lg:hidden"
            onClick={() => setOpenMenu(true)}
            category="burgerlink"
          >
            <IconEllipsisMobileMenu className="fill-current h-[36px]" />
          </Button>
        </div>
      </div>

      <LoginMobileNavigation
        className="lg:hidden"
        onOpenPostModal={() => {
          setOpenMenu(false);
        }}
        isOpen={openMenu}
        onClose={() => setOpenMenu(false)}
        onOpenLoginModal={onOpenLoginModal}
        onOpenRegisterModal={onOpenRegisterModal}
        onOpenContactUsModal={onOpenContactUsModal}
        onOpenPricingModal={onOpenPricingModal}
      />
    </div>
  );
};
