import classNames from 'classnames';
import cntl from 'cntl';

import { HelpCenterCollapse } from '@/components/atoms/common/HelpCenterCollapse';
import { CMSParagraph } from '@/components/atoms/typography/CMSParagraph';
import { HelpCenterNavigation } from '@/components/molecules/navigation/HelpCenterNavigation';
import paths from '@/utils/constants/paths.constants';

export type BlockHelpCenterMessagingProps = {
  className?: string;
};

const rootStyles = cntl`
  block-help-center-messaging
  mt-[24px]
`;

export const BlockHelpCenterMessaging = ({
  className,
}: BlockHelpCenterMessagingProps) => {
  return (
    <div className={classNames(rootStyles, className)}>
      <HelpCenterNavigation
        to={paths.helpcentercategory}
        categoryname={' << Back to Help Center'}
      />
      <HelpCenterCollapse
        pretitle="How to send a "
        title=" Direct Message"
        posttitle=" to your friends?"
      >
        <CMSParagraph>
          <p>
            To send a message to your friend please go to the messaging screen
            and click on the new message button or icon.
          </p>
          <img
            src={'/assets/images/helpcenter/messaging.jpg'}
            alt="Messaging"
            className="rounded-[15px] w-1/2 border border-primary shadow-xl shadow-grey"
          />
          <p>
            You can then ype in their handle (@Name) and select the name as it
            comes up while you are typing. Please click next to open a chat to
            the selected user.
          </p>
          <img
            src={'/assets/images/helpcenter/messaging1.jpg'}
            alt="Messaging"
            className="rounded-[15px] w-1/2 border border-primary shadow-xl shadow-grey"
          />
          <p>
            Please note that you are able to edit or delete any message you have
            sent.
          </p>
          <img
            src={'/assets/images/helpcenter/editmessage.jpg'}
            alt="Messaging"
            className="rounded-[15px] w-1/2 border border-primary shadow-xl shadow-grey"
          />
        </CMSParagraph>
      </HelpCenterCollapse>
      <HelpCenterCollapse
        pretitle="How to create a"
        title=" Group Message"
        posttitle=" with your friends?"
      >
        <CMSParagraph>
          <p>
            Please clck on the group icon where you will then be asked to add in
            the handle (@Name) of all the users you would like to add to the
            group. This will then take you to the messaging screen with the
            group created
          </p>
          <img
            src={'/assets/images/helpcenter/groupmessage.jpg'}
            alt="Messaging"
            className="rounded-[15px] w-1/2 border border-primary shadow-xl shadow-grey"
          />
          <p>
            Please note that you are able to edit or delete any message you have
            sent.
          </p>
          <img
            src={'/assets/images/helpcenter/editmessage.jpg'}
            alt="Messaging"
            className="rounded-[15px] w-1/2 border border-primary shadow-xl shadow-grey"
          />
        </CMSParagraph>
      </HelpCenterCollapse>
    </div>
  );
};
