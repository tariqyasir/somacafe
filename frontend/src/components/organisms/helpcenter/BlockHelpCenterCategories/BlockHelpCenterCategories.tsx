import classNames from 'classnames';
import cntl from 'cntl';

import IconAuthentication from '@/assets/icons/authentication.svg';
import IconBugs from '@/assets/icons/bug.svg';
import IconStreaming from '@/assets/icons/livestreaming.svg';
import IconMessaging from '@/assets/icons/message.svg';
import IconInviteFriends from '@/assets/icons/newuser.svg';
import IconNotifications from '@/assets/icons/notification.svg';
import IconPosting from '@/assets/icons/posts.svg';
import IconProfile from '@/assets/icons/profile.svg';
import IconSettings from '@/assets/icons/settings.svg';
import { HelpCenterCategoryBlock } from '@/components/molecules/helpcenter/HelpCenterCategoryBlock';
import { HelpCenterHeader } from '@/components/molecules/helpcenter/HelpCenterHeader';
import paths from '@/utils/constants/paths.constants';

export type BlockHelpCenterCategoriesProps = {
  className?: string;
};

const rootStyles = cntl`
  block-help-center-categories
  text-center
`;

export const BlockHelpCenterCategories = ({
  className,
}: BlockHelpCenterCategoriesProps) => {
  return (
    <div className={classNames(rootStyles, className)}>
      <div className="flex flex-row w-full text-center mt-[24px]">
        <HelpCenterHeader />
      </div>
      <div className="flex flex-row w-full mt-[24px] space-x-16  p-12">
        <div className="w-1/3">
          <HelpCenterCategoryBlock
            to={paths.helpcenterauthentication}
            categoryname={'Authentication'}
            icon={<IconAuthentication className="fill-primary h-[2rem]" />}
          />
        </div>
        <div className="w-1/3">
          <HelpCenterCategoryBlock
            to={paths.helpcenterposting}
            categoryname={'Posting'}
            icon={<IconPosting className="fill-primary h-[2rem]" />}
          />
        </div>
        <div className="w-1/3">
          <HelpCenterCategoryBlock
            to={paths.helpcenterprofile}
            categoryname={'Profile'}
            icon={<IconProfile className="fill-primary h-[2rem]" />}
          />
        </div>
      </div>
      <div className="flex flex-row w-full  space-x-16 p-12">
        <div className="w-1/3">
          <HelpCenterCategoryBlock
            to={paths.helpcentersettings}
            categoryname={'Settings'}
            icon={<IconSettings className="fill-primary h-[2rem]" />}
          />
        </div>
        <div className="w-1/3">
          <HelpCenterCategoryBlock
            to={paths.helpcentermessaging}
            categoryname={'Messaging'}
            icon={<IconMessaging className="fill-primary h-[2rem]" />}
          />
        </div>
        <div className="w-1/3">
          <HelpCenterCategoryBlock
            to={paths.helpcenternotifications}
            categoryname={'Notifications'}
            icon={<IconNotifications className="fill-primary h-[2rem]" />}
          />
        </div>
      </div>
      <div className="flex flex-row w-full  space-x-16 p-12">
        <div className="w-1/3">
          <HelpCenterCategoryBlock
            to={paths.helpcenterstreaming}
            categoryname={'Streaming'}
            icon={<IconStreaming className="fill-primary h-[2rem]" />}
          />
        </div>
        <div className="w-1/3">
          <HelpCenterCategoryBlock
            to={paths.helpcenterinvitefriends}
            categoryname={'Invite Friends'}
            icon={<IconInviteFriends className="fill-primary h-[2rem]" />}
          />
        </div>
        <div className="w-1/3">
          <HelpCenterCategoryBlock
            to={paths.helpcenterbugs}
            categoryname={'Bug Report'}
            icon={<IconBugs className="fill-primary h-[2rem]" />}
          />
        </div>
      </div>
    </div>
  );
};
