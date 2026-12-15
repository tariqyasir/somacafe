import classNames from 'classnames';
import cntl from 'cntl';

import IconGoLive from '@/assets/icons/livestreaming.svg';
import { Button } from '@/components/atoms/buttons/Button';
import paths from '@/utils/constants/paths.constants';

export type StartingYourStreamProps = {
  className?: string;
};

const rootStyles = cntl`
  starting-your-stream
  bg-primary 
  rounded-xl 
  p-12
  flex
  w-full
`;

export const StartingYourStream = ({ className }: StartingYourStreamProps) => {
  return (
    <div className={classNames(rootStyles, className)}>
      <div className="lg:w-1/2 space-y-[24px]">
        <div className="text-2xl font-bold text-white dark:text-white">
          Try starting your stream
        </div>
        <div className="text-white dark:text-white">
          Let’s improve our service and try turning on the stream to check all
          the functions we have been working on. Help us test and click the
          below button
        </div>
        <Button
          to={paths.streamstart}
          category="startstreamingnow"
          iconBefore={<IconGoLive />}
        >
          START STREAMING!!!
        </Button>
      </div>
      <div className="lg:w-1/2 text-right hidden sm:block">
        <img src={'/assets/images/image18.png'} alt="Streaming" />
      </div>
    </div>
  );
};
