import classNames from 'classnames';
import cntl from 'cntl';

import { HelpCenterCollapse } from '@/components/atoms/common/HelpCenterCollapse';
import { CMSParagraph } from '@/components/atoms/typography/CMSParagraph';
import { HelpCenterNavigation } from '@/components/molecules/navigation/HelpCenterNavigation';
import paths from '@/utils/constants/paths.constants';

export type BlockHelpCenterAutenticationProps = {
  className?: string;
};

const rootStyles = cntl`
  block-help-center-autentication
  mt-[24px]
`;

export const BlockHelpCenterAutentication = ({
  className,
}: BlockHelpCenterAutenticationProps) => {
  return (
    <div className={classNames(rootStyles, className)}>
      <HelpCenterNavigation
        to={paths.helpcentercategory}
        categoryname={' << Back to Help Center'}
      />

      <HelpCenterCollapse
        pretitle="How to"
        title=" Register"
        posttitle=" on Soma Cafe?"
      >
        <CMSParagraph>
          <p>
            When you register you will be asked to complete the information
            below:
          </p>
          <ul className="list-decimal pl-[24px] w-full">
            <li>Invitation Code</li>
            <li>Handle (@Name)</li>
            <li>User (Name & Surname)</li>
            <li>Email Address</li>
            <li>BIO</li>
            <li>Password</li>
            <li>Confirm Password</li>
          </ul>

          <p>
            A <b className="text-primary font-bold">Invitation Code</b> can be
            received from one of the{' '}
            <b className="text-primary font-bold">Site Administrators</b> or by
            using the <b className="text-primary font-bold">Invite a Friend</b>{' '}
            functionality which you can find on the right side of your screen.
          </p>
          <img
            src={'/assets/images/helpcenter/register.jpg'}
            alt="Login Interface"
            className="rounded-[15px] w-1/2 border border-primary shadow-xl shadow-grey"
          />
        </CMSParagraph>
      </HelpCenterCollapse>
      <HelpCenterCollapse
        pretitle="How to"
        title=" Login"
        posttitle=" to your account?"
      >
        <CMSParagraph>
          <p>To Login you will be required to provide the infomation below: </p>
          <ul className="list-decimal pl-[24px] w-full">
            <li>Email</li>
            <li>Password</li>
          </ul>
          <p>
            Please also click on the{' '}
            <b className="text-primary font-bold">Reset Password</b> or{' '}
            <b className="text-primary font-bold">Remember Me</b> section below
            to read more about those two functions.
          </p>
          <img
            src={'/assets/images/helpcenter/login.jpg'}
            alt="Login Interface"
            className="rounded-[15px] w-1/2 border border-primary shadow-xl shadow-grey"
          />
        </CMSParagraph>
      </HelpCenterCollapse>
      <HelpCenterCollapse
        pretitle="How to"
        title=" Reset"
        posttitle=" your password?"
      >
        <CMSParagraph>
          <p>
            On the login screen is a link called
            <b className="text-primary font-bold"> Forgot password.</b> When you
            click this link you will be asked for your email address.
          </p>
          <img
            src={'/assets/images/helpcenter/reset1.jpg'}
            alt="Login Interface"
            className="rounded-[15px] w-1/2 border border-primary shadow-xl shadow-grey"
          />
          <p>
            Check your email inbox for the reset password code and click on the
            link. (if not found, please check your spam folder)
          </p>
          <img
            src={'/assets/images/helpcenter/reset3.jpg'}
            alt="Login Interface"
            className="rounded-[15px] w-1/2 border border-primary shadow-xl shadow-grey"
          />
          <p>
            This should open a Soma Cafe interface where you can type in a new
            password.
          </p>
          <img
            src={'/assets/images/helpcenter/reset4.jpg'}
            alt="Login Interface"
            className="rounded-[15px] w-1/2 border border-primary shadow-xl shadow-grey"
          />
          <p>
            After confirming your password you should be able to login with your
            new password.
          </p>
        </CMSParagraph>
      </HelpCenterCollapse>
      <HelpCenterCollapse pretitle="How to" title=" Remember" posttitle=" me?">
        <CMSParagraph>
          <p>
            On the login interface there is a{' '}
            <b className="text-primary font-bold">Remember Me</b> toggle which
            will set your cookies for 30 days. This means you will not get
            logged out for this period.
          </p>
          <img
            src={'/assets/images/helpcenter/login.jpg'}
            alt="Login Interface"
            className="rounded-[15px] w-1/2 border border-primary shadow-xl shadow-grey"
          />
        </CMSParagraph>
      </HelpCenterCollapse>
      <HelpCenterCollapse
        pretitle="How to"
        title=" Logout"
        posttitle=" of your account?"
      >
        <CMSParagraph>
          <p>
            On <b className="text-primary font-bold">Desktop</b> please navigate
            to the top right corner of your device where you can click on the
            elipsis next to your profile icon, this will then give you a modal
            to navigate to your profile or to logout.
          </p>
          <img
            src={'/assets/images/helpcenter/logout.jpg'}
            alt="Login Interface"
            className="rounded-[15px] w-1/2 border border-primary shadow-xl shadow-grey"
          />
          <p>
            On <b className="text-primary font-bold">Mobile</b> you can click on
            the main navitation menu to see the big blue button that say Logout
          </p>
          <img
            src={'/assets/images/helpcenter/logoutm.jpg'}
            alt="Login Interface"
            className="rounded-[15px] w-1/2 border border-primary shadow-xl shadow-grey"
          />
        </CMSParagraph>
      </HelpCenterCollapse>
    </div>
  );
};
