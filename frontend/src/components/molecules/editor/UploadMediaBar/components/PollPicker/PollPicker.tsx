import React from 'react';

import { useFormikContext } from 'formik';

import IconPoll from '@/assets/icons/poll.svg';
import { ButtonIcon } from '@/components/atoms/buttons/ButtonIcon';

export const PollPicker = () => {
  const { setFieldValue } = useFormikContext();
  return (
    <div>
      <ButtonIcon
        onClick={() => {
          setFieldValue('type', 'poll');
        }}
        icon={<IconPoll />}
      />
    </div>
  );
};
