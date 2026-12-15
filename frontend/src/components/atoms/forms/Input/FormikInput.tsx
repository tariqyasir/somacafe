import { useField } from 'formik';

import { Input } from './Input';

export const FormikInput = (props: any) => {
  const [field, meta] = useField(props);

  return (
    <Input
      {...field}
      error={meta.touched && !!meta.error ? meta.error : undefined}
      {...props}
      name={props.name}
    />
  );
};

export default FormikInput;
