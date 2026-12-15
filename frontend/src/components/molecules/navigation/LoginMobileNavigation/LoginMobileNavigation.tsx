import { ReactNode } from 'react';

import classNames from 'classnames';
import cntl from 'cntl';

import IconArrowForward from '@/assets/icons/arrowforward.svg';
import IconEllipsisMobileMenu from '@/assets/icons/burgermenu.svg';
import IconSideBarExit from '@/assets/icons/exit.svg';
import { Button } from '@/components/atoms/buttons/Button';
import paths from '@/utils/constants/paths.constants';

import { Dropdown } from '../../common/Dropdown/Dropdown';

export type LoginMobileNavigationProps = {
  className?: string;
  children?: string | ReactNode;
  isOpen?: boolean;
  onClose?: () => void;
  onOpenPostModal: () => void;
  onOpenLoginModal: () => void;
  onOpenRegisterModal: () => void;
  onOpenContactUsModal: () => void;
  onOpenPricingModal: () => void;
};

const rootStyles = cntl`
  login-mobile-navigation
  z-40
  fixed
  top-0
  left-0
  h-full
  w-full
  pointer-events-none
  transition-colors
`;

export const LoginMobileNavigation = ({
  className,
  isOpen,
  onClose,
  onOpenLoginModal,
  onOpenRegisterModal,
  onOpenContactUsModal,
  onOpenPricingModal,
}: LoginMobileNavigationProps) => {
  return (
    <div
      className={classNames(
        rootStyles,
        isOpen && 'pointer-events-auto',
        className
      )}
      onClick={onClose}
    >
      <div
        className={classNames(
          'w-screen h-full flex flex-col justify-between bg-white dark:bg-dark relative transition-transform overflow-auto',

          !isOpen && '-translate-x-full'
        )}
        onClick={(e) => {
          e.stopPropagation();
        }}
      >
        <div className="flex justify-between w-full p-8">
          <Button
            category="link"
            className="w-fit font-bold text-lg flex items-center gap-2"
            onClick={onClose}
          >
            <IconEllipsisMobileMenu className="fill-current h-[36px]" />
            Menu
          </Button>

          <Button
            category="link"
            className="w-fit font-bold text-lg"
            onClick={onClose}
          >
            <IconSideBarExit className="w-16 h-16 fill-primary " />
          </Button>
        </div>
        <div className=" grid p-20 space-y-24 justify-content-start">
          <Button
            category="loginmenulink"
            to={paths.aboutUs}
            className="justify-between font-bold text-lg"
            iconAfter={<IconArrowForward />}
          >
            About
          </Button>
          <hr className="border-b-2 border-primary"></hr>
          <Button
            category="loginmenulink"
            onClick={onOpenPricingModal}
            className="justify-between font-bold text-lg"
            iconAfter={<IconArrowForward />}
          >
            Pricing
          </Button>
          <hr className="border-b-2 border-primary"></hr>
          <Button
            category="loginmenulink"
            onClick={onOpenContactUsModal}
            className="justify-between font-bold text-lg"
            iconAfter={<IconArrowForward />}
          >
            Contact
          </Button>
          <hr className="border-b-2 border-primary"></hr>
          <Button
            category="loginmenulink"
            to={paths.news}
            className="justify-between font-bold text-lg"
            iconAfter={<IconArrowForward />}
          >
            News
          </Button>
          <hr className="border-b-2 border-primary"></hr>
          <Dropdown
            minWidth={200}
            maxWidth={400}
            trigger={
              <Button
                category="loginmenulink"
                className="justify-between font-bold text-lg"
                iconAfter={<IconArrowForward />}
              >
                Terms
              </Button>
            }
          >
            <div className="w-full bg-white p-16 rounded-xl">
              <div>
                <p>
                  <Button
                    category="logintermsdropdown"
                    to={paths.copyright}
                    className="w-fit font-bold text-lg py-8 px-12"
                  >
                    Copyright Policy
                  </Button>
                </p>
                <p>
                  <Button
                    category="logintermsdropdown"
                    to={paths.affiliate}
                    className="w-fit font-bold text-lg py-8 px-12"
                  >
                    Affiliate Agreement
                  </Button>
                </p>
                <p>
                  <Button
                    category="logintermsdropdown"
                    to={paths.helpcenter}
                    className="w-fit font-bold text-lg py-8 px-12"
                  >
                    Help Center
                  </Button>
                </p>
                <p>
                  <Button
                    category="logintermsdropdown"
                    to={paths.termsOfService}
                    className="w-fit font-bold text-lg py-8 px-12"
                  >
                    Terms of Service
                  </Button>
                </p>
                <p>
                  <Button
                    category="logintermsdropdown"
                    to={paths.termsofsale}
                    className="w-fit font-bold text-lg py-8 px-12"
                  >
                    Terms of Sale
                  </Button>
                </p>
                <p>
                  <Button
                    category="logintermsdropdown"
                    to={paths.privacyPolicy}
                    className="w-fit font-bold text-lg py-8 px-12"
                  >
                    Privacy Policy
                  </Button>
                </p>
                <p>
                  <Button
                    category="logintermsdropdown"
                    to={paths.californiaprivacypolicy}
                    className="w-fit font-bold text-lg py-8 px-12"
                  >
                    California Privacy Policy
                  </Button>
                </p>
              </div>
            </div>
          </Dropdown>
          <hr className="border-b-2 border-primary"></hr>
          <Button
            className="w-full font-bold text-lg py-8"
            category="newlogin"
            onClick={onOpenLoginModal}
          >
            Log in
          </Button>

          <Button
            className="w-full font-bold text-lg py-8"
            category="startforfree"
            onClick={onOpenRegisterModal}
          >
            Start for Free
          </Button>
        </div>
      </div>
    </div>
  );
};
