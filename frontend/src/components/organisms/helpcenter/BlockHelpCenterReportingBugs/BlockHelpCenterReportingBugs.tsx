import classNames from 'classnames';
import cntl from 'cntl';

import { HelpCenterCollapse } from '@/components/atoms/common/HelpCenterCollapse';
import { Link } from '@/components/atoms/common/Link';
import { CMSParagraph } from '@/components/atoms/typography/CMSParagraph';
import { HelpCenterNavigation } from '@/components/molecules/navigation/HelpCenterNavigation';
import paths from '@/utils/constants/paths.constants';

export type BlockHelpCenterReportingBugsProps = {
  className?: string;
};

const rootStyles = cntl`
  block-help-center-reporting-bugs
  mt-[24px]
`;

export const BlockHelpCenterReportingBugs = ({
  className,
}: BlockHelpCenterReportingBugsProps) => {
  return (
    <div className={classNames(rootStyles, className)}>
      <HelpCenterNavigation
        to={paths.helpcentercategory}
        categoryname={' << Back to Help Center'}
      />
      <HelpCenterCollapse title="Reporting Bugs By Email">
        <CMSParagraph>
          <p>
            Thank you so much for taking the time to let us know where you found
            a bug
          </p>
          <p>
            Can we please ask that you email me all the information you have
            around the issue, the more information the faster we will be able to
            replicate and fix it for you.
          </p>
          <p>
            You can email all bug reports to{' '}
            <b className="text-primary font-bold">support@soma.cafe</b>
          </p>
          <img
            src={'/assets/images/helpcenter/thankyou.jpg'}
            alt="Invite Friends"
            className="rounded-[15px] w-full border border-primary shadow-xl shadow-grey"
          />
        </CMSParagraph>
      </HelpCenterCollapse>
      <HelpCenterCollapse title="Talk to Our Support Account">
        <CMSParagraph>
          <p>
            You can now directly message or tag our support account and one of
            our team members will get back to you as soon as possible.
          </p>
          <p>
            Please view our Support Account for general updates and information
            by clicking on this link: <br />
            <b>
              <Link to="/u/SomaSupport/" className="text-primary underline">
                Soma Support Account
              </Link>
              <br />
            </b>
            or by mentioning <br />
            <b className="text-primary">@SomaSupport</b> <br />
            in a post.
          </p>
        </CMSParagraph>
      </HelpCenterCollapse>
    </div>
  );
};
