import React, { useState } from 'react';

import clsx from 'classnames';

import IconMultistream from '@/assets/icons/multistream-home.svg';
import IconMultistreamOBS from '@/assets/icons/multistream-obs.svg';
import { MultistreamButton } from '@/components/atoms/buttons/MultistreamButton';

import { OBSStreaming } from '../../multistreaming/OBSStreaming';

export interface IStreamingMultistreamProps {
  className?: string;
  streamId: string | null;
}

// Restreaming to third-party platforms was removed; streaming software such
// as OBS can still push to the self-hosted media server.
export const StreamingMultistream: React.FC<IStreamingMultistreamProps> = ({
  className,
  streamId,
}) => {
  const [isOBSModalOpen, setIsOBSModalOpen] = useState<boolean>(false);
  return (
    <div className={clsx('w-full px-12', className)}>
      <div className="flex items-center gap-2">
        <IconMultistream className="lg:h-[24px] xl:h-[28px] text-[#0098F8]" />
        <h2 className="text-white md:text-md lg:text-lg xl:text-xl">
          Streaming software
        </h2>
      </div>
      <div className="w-full grid grid-cols-4 gap-6 mt-6">
        <MultistreamButton
          icon={<IconMultistreamOBS />}
          handleClick={() => setIsOBSModalOpen(true)}
          className="border-[#FFFFFF]"
        />
      </div>
      <OBSStreaming
        streamId={streamId}
        isOpen={isOBSModalOpen}
        handleClose={() => setIsOBSModalOpen(false)}
      />
    </div>
  );
};
