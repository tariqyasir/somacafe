import classNames from 'classnames';
import cntl from 'cntl';

import { HelpCenterCollapse } from '@/components/atoms/common/HelpCenterCollapse';
import { CMSParagraph } from '@/components/atoms/typography/CMSParagraph';
import { HelpCenterNavigation } from '@/components/molecules/navigation/HelpCenterNavigation';
import paths from '@/utils/constants/paths.constants';

export type BlockHelpCenterProfileProps = {
  className?: string;
};

const rootStyles = cntl`
  block-help-center-profile
  mt-[24px]
`;

export const BlockHelpCenterProfile = ({
  className,
}: BlockHelpCenterProfileProps) => {
  return (
    <div className={classNames(rootStyles, className)}>
      <HelpCenterNavigation
        to={paths.helpcentercategory}
        categoryname={' << Back to Help Center'}
      />
      <HelpCenterCollapse
        pretitle="How to set your"
        title=" Profile"
        posttitle=" banner,avatar and information?"
      >
        <CMSParagraph>
          <p>
            Please go to your profile by clicking on the{' '}
            <b className="text-primary font-bold">Profiile</b> menu. At the top
            of the interface you will see your banner, avatar and information
            and a <b className="text-primary font-bold">Edit Profile</b> button.
          </p>
          <img
            src={'/assets/images/helpcenter/profile.jpg'}
            alt="Profile"
            className="rounded-[15px] w-1/2 border border-primary shadow-xl shadow-grey"
          />
          <p>
            Once you clicked on Edit Profile you will be able to click on the
            camera icon to upload a new profile banner or avatar or pdated your
            information.
          </p>
          <img
            src={'/assets/images/helpcenter/editprofile.jpg'}
            alt="Profile"
            className="rounded-[15px] w-1/2 border border-primary shadow-xl shadow-grey"
          />
        </CMSParagraph>
      </HelpCenterCollapse>
    </div>
  );
};
