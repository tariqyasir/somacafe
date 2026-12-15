import classNames from 'classnames';
import cntl from 'cntl';
import Webcam from 'react-webcam';

import IconCamera from '@/assets/icons/camera.svg';
import IconMicrophone from '@/assets/icons/microphone.svg';
import { Button } from '@/components/atoms/buttons/Button';
import { Input } from '@/components/atoms/forms/Input';
import paths from '@/utils/constants/paths.constants';

export type EnterStreamingStudioProps = {
  className?: string;
};

const rootStyles = cntl`
  enter-streaming-studio
  space-y-[24px] lg:p-12
`;

export const EnterStreamingStudio = ({
  className,
}: EnterStreamingStudioProps) => {
  return (
    <div className={classNames(rootStyles, className)}>
      <div className="flex items-center justify-center w-full">
        <Webcam width={384} height={216} />
      </div>
      <div className="flex w-full justify-center">
        <Button category="link">
          <IconMicrophone className="h-[18px] fill-primary" />
        </Button>
        <Button category="link">
          <IconCamera className="h-[18px] fill-primary" />
        </Button>
      </div>
      <div>
        <Input
          isRequired
          label="Your Name"
          onBlur={() => {}}
          onChange={function noRefCheck() {}}
          onFocus={function noRefCheck() {}}
          onKeyPress={function noRefCheck() {}}
          placeholder="Your Name"
          value={''}
          id={''}
        />
      </div>
      <div>
        <Input
          isRequired
          label="Description"
          onBlur={() => {}}
          onChange={function noRefCheck() {}}
          onFocus={function noRefCheck() {}}
          onKeyPress={function noRefCheck() {}}
          placeholder="Description"
          value={''}
          id={''}
        />
      </div>
      <div>
        <Button className="rounded-xl" to={paths.streamstart}>
          Enter Streaming Studio
        </Button>
      </div>
    </div>
  );
};
