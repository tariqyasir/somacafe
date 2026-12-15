import React from 'react';

import { useField } from 'formik';

import { RadioBoxPaymentTiers } from '.';

export const FormikRadioBoxPaymentTiers = (props: any) => {
  const [field] = useField({
    ...props,
    type: 'checkbox',
  });

  return (
    <RadioBoxPaymentTiers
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
