import clsx from 'classnames';
import cntl from 'cntl';

import { StartingYourStream } from '../../streaming/StartingYourStream';
import { StreamSupport } from '../../streaming/StreamSupport';
import { WelcomeBlock } from '../../streaming/WelcomeBlock';

export type StreamingNavigationProps = {
  className?: string;
  active?: 'golive';
};

const rootStyles = cntl`
streaming-navigation
w-full
lg:flex
lg:h-70
lg:space-x-[24px]
lg:p-8

`;

export const StreamingNavigation = ({
  className,
}: StreamingNavigationProps) => {
  return (
    <div className={clsx(rootStyles, className)}>
      <div className="hidden md:block w-1/4">
        <WelcomeBlock />
      </div>
      <div className=" lg:w-2/4">
        <StartingYourStream />
      </div>
      <div className="hidden md:block w-1/4">
        <StreamSupport />
      </div>
    </div>
  );
};

export default StreamingNavigation;
