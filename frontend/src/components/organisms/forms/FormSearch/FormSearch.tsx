import clsx from 'classnames';
import cntl from 'cntl';
import { Formik, Form } from 'formik';
import { useRouter } from 'next/router';

import { FormikSearchInput } from '@/components/atoms/forms/Input';

export type FormSearchProps = {
  className?: string;
};

const rootStyles = cntl`
  form-search
`;

export const FormSearch = ({ className }: FormSearchProps) => {
  const { query, push, pathname } = useRouter();
  const type = pathname?.includes('search') ? pathname.split('/')[2] : 'people';

  return (
    <Formik
      initialValues={{ search: (query?.q as string) || '' }}
      enableReinitialize
      onSubmit={(values) => {
        if (values.search) {
          push(`/search/${type}?q=${encodeURIComponent(values.search)}`);
        }
      }}
    >
      {() => (
        <Form className={clsx(rootStyles, className)}>
          <FormikSearchInput
            type="search"
            placeholder="Search Soma Cafe"
            name="search"
            isSearch
            onSearch={(value: any) => {
              // eslint-disable-next-line no-console
              console.log('Handle popup', value);
            }}
          />
        </Form>
      )}
    </Formik>
  );
};
