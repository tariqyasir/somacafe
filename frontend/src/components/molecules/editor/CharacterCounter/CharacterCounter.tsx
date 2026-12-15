import classNames from 'classnames';
import cntl from 'cntl';

import { ProgressRingBar } from '@/components/molecules/editor/ProgressRingBar';
import config from '@/utils/constants/config.constants';

import { getProgressRingBarProps } from './utils/getProgressBarProps';

export type CharacterCounterProps = {
  value?: string;
};

const rootStyles = cntl`
  character-counter
  inline-block
  transition
`;

export const CharacterCounter = ({ value }: CharacterCounterProps) => {
  const { uiStatus, ...propsRingBar } = getProgressRingBarProps(
    value,
    config.maxPostCharacters
  );

  return (
    <div
      className={classNames(rootStyles, {
        'scale-110': uiStatus === 'bigRing',
      })}
    >
      <ProgressRingBar
        progress={propsRingBar.progress}
        textLabel={propsRingBar.textLabel}
        colorBar={propsRingBar.colorBar}
        hideRingBar={propsRingBar.hideRingBar}
      />
    </div>
  );
};
