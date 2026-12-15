import classNames from 'classnames';
import cntl from 'cntl';

import { HelpCenterCollapse } from '@/components/atoms/common/HelpCenterCollapse';
import { CMSParagraph } from '@/components/atoms/typography/CMSParagraph';
import { HelpCenterNavigation } from '@/components/molecules/navigation/HelpCenterNavigation';
import paths from '@/utils/constants/paths.constants';

export type BlockHelpCenterStreamingProps = {
  className?: string;
};

const rootStyles = cntl`
  block-help-center-streaming
  mt-[24px]
`;

export const BlockHelpCenterStreaming = ({
  className,
}: BlockHelpCenterStreamingProps) => {
  return (
    <div className={classNames(rootStyles, className)}>
      <HelpCenterNavigation
        to={paths.helpcentercategory}
        categoryname={' << Back to Help Center'}
      />
      <HelpCenterCollapse
        pretitle="How to setup you"
        title=" Streaming"
        posttitle=" defaults?"
      >
        <CMSParagraph>
          <p>
            Information will be available shortly once we release this feature
            soon
          </p>
        </CMSParagraph>
      </HelpCenterCollapse>{' '}
      <HelpCenterCollapse
        pretitle="How to setup you"
        title=" Streaming"
        posttitle=" scheduling?"
      >
        <CMSParagraph>
          <p>
            Information will be available shortly once we release this feature
            soon
          </p>
        </CMSParagraph>
      </HelpCenterCollapse>
      <HelpCenterCollapse
        pretitle="How to"
        title=" Stream"
        posttitle=" on Soma?"
      >
        <CMSParagraph>
          <p>
            Information will be available shortly once we release this feature
            soon
          </p>
        </CMSParagraph>
      </HelpCenterCollapse>
      <HelpCenterCollapse
        pretitle="How to participatein"
        title=" Live Streaming"
        posttitle=" chats?"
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
