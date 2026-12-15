import React from 'react';

import { useField } from 'formik';

import { Checkbox } from './Checkbox';

export const FormikCheckbox = (props: any) => {
  const [field] = useField({
    ...props,
    type: 'checkbox',
  });

  return (
    <Checkbox
      {...field}
      {...props}
      onChange={(e: any) => {
        field.onChange(e);
        if (props.onChange) {
          props.onChange(e);
        }
      }}
    />
  );
};
