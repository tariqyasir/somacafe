import { ReactNode, useEffect, useState } from 'react';

import classNames from 'classnames';
import cntl from 'cntl';
// import { add, formatISO } from 'date-fns';
import { intervalToDuration } from 'date-fns';

import { Select } from '@/components/atoms/forms/Select';

export type PollLengthProps = {
  className?: string;
  children?: string | ReactNode;
  onChange: (values: any) => void;
  value: string | PollLengthValueTypes;
};

export type PollLengthValueTypes = {
  days: number;
  hours: number;
  minutes: number;
};

const rootStyles = cntl`
  poll-length
  flex
  space-x-[8px]
`;

function getOptions(count: number, from?: number) {
  const options = [];

  // eslint-disable-next-line no-plusplus
  for (let i = from || 0; i < count; i++) {
    options.push({ label: i, value: i });
  }

  return options;
}

export const PollLength = ({ className, onChange, value }: PollLengthProps) => {
  const [valueState, setValueState] = useState<PollLengthValueTypes>({
    days: 1,
    hours: 0,
    minutes: 0,
  });

  const [minutesOptions, setMinutesOptions] = useState(getOptions(60));

  function handleChange(e: any) {
    const nextValues = {
      ...valueState,
      [`${e.target.name}`]: parseInt(e.target.value, 10),
    };

    if (nextValues.days === 7) {
      nextValues.hours = 0;
      nextValues.minutes = 0;
    }

    if (nextValues.days === 0 && nextValues.hours === 0) {
      if (nextValues.minutes === 0 && e.target.name !== 'hours') {
        nextValues.hours = 1;
      } else if (nextValues.minutes < 5) {
        nextValues.minutes = 5;
        setMinutesOptions(getOptions(60, 5));
      }
    } else {
      setMinutesOptions(getOptions(60));
    }

    // console.log(formatISO(add(new Date(), nextValues)));

    onChange(nextValues);
    setValueState(nextValues);
  }

  useEffect(() => {
    if (value) {
      if (typeof value === 'string') {
        const { days, hours, minutes } = intervalToDuration({
          start: new Date(),
          end: new Date(value),
        });

        if (
          days !== undefined &&
          hours !== undefined &&
          minutes !== undefined
        ) {
          setValueState({
            days,
            hours,
            minutes,
          });
        }
      } else {
        setValueState(value);
      }
    }
  }, [value]);

  return (
    <div className={classNames(rootStyles, className)}>
      <Select
        id="poll-days"
        value={valueState.days}
        options={getOptions(8)}
        name="days"
        onChange={handleChange}
        label="Days"
      />

      <Select
        id="poll-hours"
        value={valueState.hours}
        options={getOptions(24)}
        name="hours"
        onChange={handleChange}
        label="Hours"
        disabled={valueState.days === 7}
      />

      <Select
        id="poll-minutes"
        value={valueState.minutes}
        options={minutesOptions}
        name="minutes"
        onChange={handleChange}
        label="Minutes"
        disabled={valueState.days === 7}
      />
    </div>
  );
};
