import { useField } from 'formik';

import { SearchInput } from './SearchInput';

export const FormikSearchInput = (props: any) => {
  const [field, meta] = useField(props);

  return (
    <SearchInput
      {...field}
      error={meta.touched && !!meta.error ? meta.error : undefined}
      {...props}
      name={props.name}
    />
  );
};

export default FormikSearchInput;
