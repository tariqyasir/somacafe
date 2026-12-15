import classNames from 'classnames';
import cntl from 'cntl';

import IconEllipsis from '@/assets/icons/ellipsis.svg';
import IconEmoji from '@/assets/icons/emojipicker.svg';
import IconGif from '@/assets/icons/gifupload.svg';
import IconLike from '@/assets/icons/likes.svg';
import IconComment from '@/assets/icons/reply.svg';
import IconRepost from '@/assets/icons/repost.svg';
import IconShare from '@/assets/icons/share.svg';
import { HelpCenterCollapse } from '@/components/atoms/common/HelpCenterCollapse';
import { CMSParagraph } from '@/components/atoms/typography/CMSParagraph';
import { HelpCenterNavigation } from '@/components/molecules/navigation/HelpCenterNavigation';
import paths from '@/utils/constants/paths.constants';

export type BlockHelpCenterPostingProps = {
  className?: string;
};

const rootStyles = cntl`
  block-help-center-posting
  mt-[24px]
`;

export const BlockHelpCenterPosting = ({
  className,
}: BlockHelpCenterPostingProps) => {
  return (
    <div className={classNames(rootStyles, className)}>
      <HelpCenterNavigation
        to={paths.helpcentercategory}
        categoryname={' << Back to Help Center'}
      />
      <HelpCenterCollapse
        pretitle="What is the"
        title=" Character Limit"
        posttitle=" on a post?"
      >
        <CMSParagraph>
          <p>
            The character Limit were set to 360 characters when you add a new
            post.
          </p>
          <img
            src={'/assets/images/helpcenter/posting.jpg'}
            alt="Posting"
            className="rounded-[15px] w-1/2 border border-primary shadow-xl shadow-grey"
          />
        </CMSParagraph>
      </HelpCenterCollapse>
      <HelpCenterCollapse
        pretitle="How to load a"
        title=" GIF"
        posttitle=" on a post?"
      >
        <CMSParagraph>
          <p>
            You can click on the{' '}
            <b className="text-primary font-bold">GIF icon</b>{' '}
            <IconGif className="fill-primary hidden md:inline-block w-[14px] h-[14px]" />{' '}
            that will give you a modal from which you can select a GIF you want
            to use in your post.
          </p>
          <img
            src={'/assets/images/helpcenter/gif.jpg'}
            alt="Posting"
            className="rounded-[15px] w-1/2 border border-primary shadow-xl shadow-grey"
          />
        </CMSParagraph>
      </HelpCenterCollapse>
      <HelpCenterCollapse
        pretitle="How to upload"
        title=" Images & Videos"
        posttitle=" on a post?"
      >
        <CMSParagraph>
          <p>
            Please click on the media icon, once you did this it will open a
            upload screen from where you can select multiple images or videos.
            Please note there is a size restriction on this of{' '}
            <b className="text-primary font-bold">512MB</b> at the moment.
          </p>
          <img
            src={'/assets/images/helpcenter/posting.jpg'}
            alt="Posting"
            className="rounded-[15px] w-1/2 border border-primary shadow-xl shadow-grey"
          />
        </CMSParagraph>
      </HelpCenterCollapse>
      <HelpCenterCollapse
        pretitle="How to use"
        title=" Emojis"
        posttitle=" on a post?"
      >
        <CMSParagraph>
          <p>
            Please cllick on the smiley icon{' '}
            <IconEmoji className="fill-primary hidden md:inline-block w-[14px] h-[14px]" />
            , this will open the{' '}
            <b className="text-primary font-bold">emoji library</b>
            from where you can select the one you wish to use on your post
          </p>

          <img
            src={'/assets/images/helpcenter/emoji.jpg'}
            alt="Posting"
            className="rounded-[15px] w-1/2 border border-primary shadow-xl shadow-grey"
          />
        </CMSParagraph>
      </HelpCenterCollapse>
      <HelpCenterCollapse
        pretitle="How does "
        title=" Post Privacy"
        posttitle=" work?"
      >
        <CMSParagraph>
          <p>
            You can click and set who can reply on your post, this will give you
            3 options:
          </p>
          <ul className="list-decimal pl-[24px] w-full">
            <li>Everyone</li>
            <li>People you follow</li>
            <li>Only people you mention</li>
          </ul>
          <img
            src={'/assets/images/helpcenter/privacy.jpg'}
            alt="Posting"
            className="rounded-[15px] w-1/2 border border-primary shadow-xl shadow-grey"
          />
        </CMSParagraph>
      </HelpCenterCollapse>
      <HelpCenterCollapse
        pretitle="How do you  "
        title=" Repost"
        posttitle=" on your timeline?"
      >
        <CMSParagraph>
          <p>
            Please click on this icon to be able to repost a post to your
            timeline{' '}
            <IconRepost className="fill-primary hidden md:inline-block w-[14px] h-[14px]" />{' '}
            When you click Repost it will share the post right away on your
            timeline.
          </p>
          <img
            src={'/assets/images/helpcenter/quotepost.jpg'}
            alt="Posting"
            className="rounded-[15px] w-1/2 border border-primary shadow-xl shadow-grey"
          />
        </CMSParagraph>
      </HelpCenterCollapse>
      <HelpCenterCollapse
        pretitle="How do you"
        title=" Quote a post"
        posttitle=" to your timeline?"
      >
        <CMSParagraph>
          <p>
            Please click on this icon to be able to quote a post to your
            timeline{' '}
            <IconRepost className="fill-primary hidden md:inline-block w-[14px] h-[14px]" />{' '}
            When you click Quote Post it will ask you to leave a comment before
            sharing it on your timeline.
          </p>
          <img
            src={'/assets/images/helpcenter/quotepost.jpg'}
            alt="Posting"
            className="rounded-[15px] w-1/2 border border-primary shadow-xl shadow-grey"
          />
        </CMSParagraph>
      </HelpCenterCollapse>
      <HelpCenterCollapse
        pretitle="How do you"
        title=" Reply"
        posttitle=" on a post?"
      >
        <CMSParagraph>
          <p>
            Please click on this icon to be able to reply to post{' '}
            <IconComment className="fill-primary hidden md:inline-block w-[14px] h-[14px]" />{' '}
            When you click Reply you will see a modal where you will be asked to
            type in your reply
          </p>
          <img
            src={'/assets/images/helpcenter/commentpost.jpg'}
            alt="Posting"
            className="rounded-[15px] w-1/2 border border-primary shadow-xl shadow-grey"
          />
        </CMSParagraph>
      </HelpCenterCollapse>
      <HelpCenterCollapse
        pretitle="How do you"
        title=" Like"
        posttitle=" a post?"
      >
        <CMSParagraph>
          <p>
            Please click on this icon to be able to reply to post{' '}
            <IconLike className="fill-primary hidden md:inline-block w-[14px] h-[14px]" />{' '}
            When you click Reply you will see a modal where you will be asked to
            type in your reply
          </p>
          <img
            src={'/assets/images/helpcenter/posting.jpg'}
            alt="Posting"
            className="rounded-[15px] w-1/2 border border-primary shadow-xl shadow-grey"
          />
        </CMSParagraph>
      </HelpCenterCollapse>
      <HelpCenterCollapse
        pretitle="How do you"
        title=" Share"
        posttitle=" a post?"
      >
        <CMSParagraph>
          <p>
            Please click on this icon to be able to share a post{' '}
            <IconShare className="fill-primary hidden md:inline-block w-[14px] h-[14px]" />{' '}
          </p>
          <img
            src={'/assets/images/helpcenter/sharepost.jpg'}
            alt="Posting"
            className="rounded-[15px] w-1/2 border border-primary shadow-xl shadow-grey"
          />
        </CMSParagraph>
      </HelpCenterCollapse>
      <HelpCenterCollapse
        pretitle="How do you"
        title=" Delete"
        posttitle=" a post?"
      >
        <CMSParagraph>
          <p>
            Please click on this icon to be able to delete a post{' '}
            <IconEllipsis className="fill-primary hidden md:inline-block w-[14px] h-[14px]" />{' '}
          </p>
          <img
            src={'/assets/images/helpcenter/editpost.jpg'}
            alt="Posting"
            className="rounded-[15px] w-1/2 border border-primary shadow-xl shadow-grey"
          />
          <p>You can only delete your own posts</p>
        </CMSParagraph>
      </HelpCenterCollapse>
      <HelpCenterCollapse
        pretitle="How do you"
        title=" Edit"
        posttitle=" a post?"
      >
        <CMSParagraph>
          <p>
            Please click on this icon to be able to edit a post{' '}
            <IconEllipsis className="fill-primary hidden md:inline-block w-[14px] h-[14px]" />{' '}
          </p>
          <img
            src={'/assets/images/helpcenter/editpost.jpg'}
            alt="Posting"
            className="rounded-[15px] w-1/2 border border-primary shadow-xl shadow-grey"
          />
          <p>You can only edit your own post</p>
        </CMSParagraph>
      </HelpCenterCollapse>
      <HelpCenterCollapse
        pretitle="How do you"
        title=" Unfolow"
        posttitle=" a user?"
      >
        <CMSParagraph>
          <p>
            Please click on this icon to be able to unfollow a user{' '}
            <IconEllipsis className="fill-primary hidden md:inline-block w-[14px] h-[14px]" />{' '}
          </p>
          <img
            src={'/assets/images/helpcenter/postinteraction.jpg'}
            alt="Posting"
            className="rounded-[15px] w-1/2 border border-primary shadow-xl shadow-grey"
          />
          <p>
            Once you have unfollowed someone you will not longer see their posts
            on your timeline
          </p>
        </CMSParagraph>
      </HelpCenterCollapse>
      <HelpCenterCollapse
        pretitle="How do you"
        title=" Mute"
        posttitle=" a user?"
      >
        <CMSParagraph>
          <p>
            Please click on this icon to be able to mute a user{' '}
            <IconEllipsis className="fill-primary hidden md:inline-block w-[14px] h-[14px]" />{' '}
          </p>
          <img
            src={'/assets/images/helpcenter/postinteraction.jpg'}
            alt="Posting"
            className="rounded-[15px] w-1/2 border border-primary shadow-xl shadow-grey"
          />
          <p>
            Once you have muted someone they will no longer be able to interact
            or see with your posts.
          </p>
        </CMSParagraph>
      </HelpCenterCollapse>
      <HelpCenterCollapse
        pretitle="How do you"
        title=" Block"
        posttitle=" a user?"
      >
        <CMSParagraph>
          <p>
            Please click on this icon to be able to block a user{' '}
            <IconEllipsis className="fill-primary hidden md:inline-block w-[14px] h-[14px]" />{' '}
          </p>
          <img
            src={'/assets/images/helpcenter/postinteraction.jpg'}
            alt="Posting"
            className="rounded-[15px] w-1/2 border border-primary shadow-xl shadow-grey"
          />
          <p>
            Once you have muted someone they will no longer be able to see you
            nor will you be able to see them
          </p>
        </CMSParagraph>
      </HelpCenterCollapse>
      <HelpCenterCollapse
        pretitle="How do you"
        title=" Report"
        posttitle=" a user?"
      >
        <CMSParagraph>
          <p>
            Please click on this icon to be able to report a user{' '}
            <IconEllipsis className="fill-primary hidden md:inline-block w-[14px] h-[14px]" />{' '}
          </p>
          <img
            src={'/assets/images/helpcenter/postinteraction.jpg'}
            alt="Posting"
            className="rounded-[15px] w-1/2 border border-primary shadow-xl shadow-grey"
          />
          <p>We are receiving all reports and will be reviewing these.</p>
        </CMSParagraph>
      </HelpCenterCollapse>
    </div>
  );
};
