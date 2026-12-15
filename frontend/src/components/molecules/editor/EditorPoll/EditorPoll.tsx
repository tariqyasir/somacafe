import classNames from 'classnames';
import cntl from 'cntl';

import { Button } from '@/components/atoms/buttons/Button';

import { PollInputs } from '../../forms/PollInputs';
import { PollLength } from '../../forms/PollLength';

export type EditorPollProps = {
  className?: string;
  onRemove: () => void;
  expireAt?: string | PollLengthValueTypes;
  options?: string[];
  onExpireChange: (data: any) => void;
  onPollChange: (data: any) => void;
};

export type PollLengthValueTypes = {
  days: number;
  hours: number;
  minutes: number;
};

const rootStyles = cntl`
  editor-poll
  p-[16px]
  border
  border-white
  bg-gray-100
  dark:border-dark
  dark:bg-dark-lighten
  rounded-xl
  space-y-[16px]
`;

export const EditorPoll = ({
  className,
  onRemove,
  options,
  expireAt,
  onExpireChange,
  onPollChange,
}: EditorPollProps) => {
  if (!expireAt || !options) return null;

  return (
    <div className={classNames(rootStyles, className)}>
      <PollInputs value={options} onChange={onPollChange} />
      <div>
        <div className="mb-[8px]">Poll length</div>
        <PollLength onChange={onExpireChange} value={expireAt} />
      </div>

      <Button onClick={onRemove}>Remove poll</Button>
    </div>
  );
};
