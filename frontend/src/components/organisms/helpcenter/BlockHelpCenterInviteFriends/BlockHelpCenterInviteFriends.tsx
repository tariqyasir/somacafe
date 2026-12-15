import classNames from 'classnames';
import cntl from 'cntl';

import { HelpCenterCollapse } from '@/components/atoms/common/HelpCenterCollapse';
import { CMSParagraph } from '@/components/atoms/typography/CMSParagraph';
import { HelpCenterNavigation } from '@/components/molecules/navigation/HelpCenterNavigation';
import paths from '@/utils/constants/paths.constants';

export type BlockHelpCenterInviteFriendsProps = {
  className?: string;
};

const rootStyles = cntl`
  block-help-center-invite-friends
  mt-[24px]
`;

export const BlockHelpCenterInviteFriends = ({
  className,
}: BlockHelpCenterInviteFriendsProps) => {
  return (
    <div className={classNames(rootStyles, className)}>
      <HelpCenterNavigation
        to={paths.helpcentercategory}
        categoryname={' << Back to Help Center'}
      />
      <HelpCenterCollapse
        pretitle="How to"
        title=" Invite"
        posttitle=" your friends?"
      >
        <CMSParagraph>
          <p>
            You can invite your friends to Soma Cafe, this feature will generate
            a invite code and email it to your friend. Please ask your friend to
            look at the spam folder if they did not receive the invite email. By
            clicking on the link in the invite email the invite code will be
            auto populated on the registration screen to make it easier for your
            friend to register.
          </p>
          <p>
            We will set an auto follow to your friend as soon as they
            registered.
          </p>
          <p>
            On <b className="text-primary font-bold">Mobile</b> you can navigate
            to your main menu where you will find a link to the invite friend
            feature.
            <img
              src={'/assets/images/helpcenter/invitefriendsmobile.jpg'}
              alt="Invite Friends"
              className="rounded-[15px] w-1/2 border border-primary shadow-xl shadow-grey"
            />
          </p>
          <p>
            On <b className="text-primary font-bold">Desktop</b> you can look at
            the top right corner of your screen to see the invite friends
            button.
          </p>
          <img
            src={'/assets/images/helpcenter/invitefriends1.jpg'}
            alt="Invite Friends"
            className="rounded-[15px] w-1/2 border border-primary shadow-xl shadow-grey"
          />
          <p>
            Once you click on{' '}
            <b className="text-primary font-bold">Invite Friends</b> you will
            see the below interface where you can add your friends name and
            email
          </p>
          <img
            src={'/assets/images/helpcenter/invitefriends.jpg'}
            alt="Invite Friends"
            className="rounded-[15px] w-1/2 border border-primary shadow-xl shadow-grey"
          />
          <p>Below is an example of the email your friend will receive</p>
          <img
            src={'/assets/images/helpcenter/ivnitemeail.jpg'}
            alt="Invite Friends"
            className="rounded-[15px] w-1/2 border border-primary shadow-xl shadow-grey"
          />
        </CMSParagraph>
      </HelpCenterCollapse>
    </div>
  );
};
