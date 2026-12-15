import { ReactNode } from 'react';

import classNames from 'classnames';
import cntl from 'cntl';

export type StreamSupportProps = {
  className?: string;
  children?: string | ReactNode;
};

const rootStyles = cntl`
  stream-support
  bg-[#F8D000] 
  rounded-xl 
  p-12
  min-h-full
  flex
  w-full
`;

export const StreamSupport = ({ className }: StreamSupportProps) => {
  return (
    <div className={classNames(rootStyles, className)}>
      <div className="w-1/2 space-y-[24px]">
        <div className="text-2xl font-bold text-white dark:text-white">
          Please report all bugs to:
        </div>
        <div>Help us improve our project</div>
        <div>
          <b className="underline underline-offset-1">support@soma.cafe</b>
        </div>
      </div>
      <div className="w-1/2">
        <img src={'/assets/images/image17.png'} alt="Streaming" />
      </div>
    </div>
  );
};
