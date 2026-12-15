import classNames from 'classnames';
import cntl from 'cntl';

import { HelpCenterCollapse } from '@/components/atoms/common/HelpCenterCollapse';
import { CMSParagraph } from '@/components/atoms/typography/CMSParagraph';
import { HelpCenterNavigation } from '@/components/molecules/navigation/HelpCenterNavigation';
import paths from '@/utils/constants/paths.constants';

export type BlockHelpCenterSettingsProps = {
  className?: string;
};

const rootStyles = cntl`
  block-help-center-settings
  mt-[24px]
`;

export const BlockHelpCenterSettings = ({
  className,
}: BlockHelpCenterSettingsProps) => {
  return (
    <div className={classNames(rootStyles, className)}>
      <HelpCenterNavigation
        to={paths.helpcentercategory}
        categoryname={' << Back to Help Center'}
      />
      <HelpCenterCollapse
        pretitle="How to setup you"
        title=" Notification"
        posttitle=" Settings?"
      >
        <CMSParagraph>
          <p>
            You can toggle any of the below actions on or off for which we will
            be sending browser notifications on:
          </p>
          <ul className="list-decimal pl-[24px] w-full">
            <li>Mentions</li>
            <li>Repost/Quoted</li>
            <li>Likes</li>
            <li>Comments</li>
            <li>Follower</li>
            <li>Message</li>
          </ul>
        </CMSParagraph>
      </HelpCenterCollapse>
      <HelpCenterCollapse
        pretitle="How to setup you"
        title=" Streaming"
        posttitle=" Settings?"
      >
        <CMSParagraph>
          <p>
            Information will be available shortly once we release this feature
            soon
          </p>
        </CMSParagraph>
      </HelpCenterCollapse>
      <HelpCenterCollapse
        pretitle="How to setup you"
        title=" Payment"
        posttitle=" Settings?"
      >
        <CMSParagraph>
          <p>
            Information will be available shortly once we release this feature
            soon
          </p>
        </CMSParagraph>
      </HelpCenterCollapse>
    </div>
  );
};
