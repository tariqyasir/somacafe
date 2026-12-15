import React from 'react';

import { useField } from 'formik';

import { Select } from './Select';

export const FormikSelect = (props: any) => {
  const [field, meta] = useField({
    ...props,
  });

  return (
    <Select
      {...field}
      error={meta.touched && !!meta.error ? meta.error : undefined}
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
