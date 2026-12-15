import { useState } from 'react';

import classNames from 'classnames';
import cntl from 'cntl';

import IconLayoutFive from '@/assets/icons/layout-five.svg';
import IconLayoutFour from '@/assets/icons/layout-four.svg';
import IconLayoutOne from '@/assets/icons/layout-one.svg';
import IconLayoutSix from '@/assets/icons/layout-six.svg';
import IconLayoutThree from '@/assets/icons/layout-three.svg';
import IconLayoutTwo from '@/assets/icons/layout-two.svg';
import { StreamLayoutButton } from '@/components/atoms/buttons/StreamLayoutButton/StreamLayoutButton';

export type StudioViewSwitchProps = {
  className?: string;
};

const rootStyles = cntl`
  studio-view-switch
  flex
  justify-between
  w-full
  space-x-[36px]
  py-16
`;

export const StudioViewSwitch = ({ className }: StudioViewSwitchProps) => {
  const [layoutId, setLayoutId] = useState<number>(0);
  const handleLayoutChange = (selectedId: number) => {
    setLayoutId(selectedId);
  };
  return (
    <div className={classNames(rootStyles, className)}>
      <StreamLayoutButton
        handleClick={handleLayoutChange}
        layoutId={1}
        isActive={layoutId === 1}
        layoutIcon={<IconLayoutOne />}
      />
      <StreamLayoutButton
        handleClick={handleLayoutChange}
        layoutId={2}
        isActive={layoutId === 2}
        layoutIcon={<IconLayoutTwo />}
      />
      <StreamLayoutButton
        handleClick={handleLayoutChange}
        layoutId={3}
        isActive={layoutId === 3}
        layoutIcon={<IconLayoutThree />}
      />
      <StreamLayoutButton
        handleClick={handleLayoutChange}
        layoutId={4}
        isActive={layoutId === 4}
        layoutIcon={<IconLayoutFour />}
      />
      <StreamLayoutButton
        handleClick={handleLayoutChange}
        layoutId={5}
        isActive={layoutId === 5}
        layoutIcon={<IconLayoutFive />}
      />
      <StreamLayoutButton
        handleClick={handleLayoutChange}
        layoutId={6}
        isActive={layoutId === 6}
        layoutIcon={<IconLayoutSix />}
      />
    </div>
  );
};
