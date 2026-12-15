import React from 'react';

import { useField } from 'formik';

import { HelpCenterDeviceUsage } from './HelpCenterDeviceUsage';

export const FormikHelpCenterDeviceUsage = (props: any) => {
  const [field] = useField({
    ...props,
    type: 'radio',
  });

  return (
    <HelpCenterDeviceUsage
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
