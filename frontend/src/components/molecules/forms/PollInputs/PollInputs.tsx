import { useState } from 'react';

import classNames from 'classnames';
import cntl from 'cntl';

import IconPlus from '@/assets/icons/plus.svg';
import { ButtonIcon } from '@/components/atoms/buttons/ButtonIcon';
import { Input } from '@/components/atoms/forms/Input';

export type PollInputsProps = {
  className?: string;
  onChange: (values: string[]) => void;
  value: string[];
};

const rootStyles = cntl`
  poll-inputs
  flex
  items-end
  space-x-[8px]
`;

export const PollInputs = ({ className, onChange, value }: PollInputsProps) => {
  const [values, setValues] = useState(value || ['', '']);

  return (
    <div className={classNames(rootStyles, className)}>
      <div className="space-y-[16px] flex-1">
        {values.map((item, index) => (
          <Input
            placeholder={`Choice ${index + 1} ${index > 1 ? '(optional)' : ''}`}
            id={`poll-${index}`}
            key={`poll-${index}`}
            value={item}
            onChange={(e) => {
              const newValues = [...values];
              newValues[index] = e.target.value;

              setValues(newValues);
              onChange(newValues.filter((i: string) => i));
            }}
          />
        ))}
      </div>
      {values.length < 4 && (
        <ButtonIcon
          className="mb-[6px]"
          onClick={() => {
            const newValues = [...values];
            newValues.push('');

            setValues(newValues);
            onChange(newValues);
          }}
          icon={<IconPlus />}
        />
      )}
    </div>
  );
};
