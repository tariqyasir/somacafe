import classNames from 'classnames';
import cntl from 'cntl';

import { HelpCenterCollapse } from '@/components/atoms/common/HelpCenterCollapse';
import { CMSParagraph } from '@/components/atoms/typography/CMSParagraph';
import { HelpCenterNavigation } from '@/components/molecules/navigation/HelpCenterNavigation';
import paths from '@/utils/constants/paths.constants';

export type BlockHelpCenterNotificationsProps = {
  className?: string;
};

const rootStyles = cntl`
  block-help-center-notifications
    mt-[24px]
`;

export const BlockHelpCenterNotifications = ({
  className,
}: BlockHelpCenterNotificationsProps) => {
  return (
    <div className={classNames(rootStyles, className)}>
      <HelpCenterNavigation
        to={paths.helpcentercategory}
        categoryname={' << Back to Help Center'}
      />
      <HelpCenterCollapse
        pretitle="What is a"
        title=" Browser"
        posttitle=" notification?"
      >
        <CMSParagraph>
          <p>
            Once we release notifications shortly you will be getting browser
            notiifcation and we will be loading up more detail on this once
            released
          </p>
        </CMSParagraph>
      </HelpCenterCollapse>
      <HelpCenterCollapse
        pretitle="Where to see a"
        title=" Notification"
        posttitle=" list?"
      >
        <CMSParagraph>
          <p>
            To see a list of all the notifications you received you can click
            ont he Notifications menu on the left side of your screen or on the
            mobile main menu icon. Once you have seen the notifications the
            unseen count will reduce as well
          </p>
        </CMSParagraph>
      </HelpCenterCollapse>
    </div>
  );
};
