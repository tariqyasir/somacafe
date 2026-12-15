import { ReactNode } from 'react';

import clsx from 'classnames';
import cntl from 'cntl';
import { Formik, Form } from 'formik';

import { Button } from '@/components/atoms/buttons/Button';
import { FormikInput } from '@/components/atoms/forms/Input';
import resetSchema from '@/utils/forms/schemas/reset.schemas';

export type FormResetProps = {
  className?: string;
  children?: string | ReactNode;
  onSubmit: (value: FormResetValuesProps) => void;
};

export type FormResetValuesProps = {
  password: string;
  confirmPassword: string;
};

const rootStyles = cntl`
  form-reset
`;

export const FormReset = ({ className, onSubmit }: FormResetProps) => {
  const initialValues: FormResetValuesProps = {
    password: '',
    confirmPassword: '',
  };

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={resetSchema}
      onSubmit={onSubmit}
    >
      {({ isSubmitting }) => (
        <Form className={clsx(rootStyles, className)}>
          <div className="space-y-24">
            <FormikInput
              name="password"
              label="New Password"
              isRequired
              type="password"
              placeholder="Enter Password"
              readOnly={isSubmitting}
            />
            <FormikInput
              name="confirmPassword"
              label="Confirm Password"
              isRequired
              type="password"
              placeholder="Confirm password"
              readOnly={isSubmitting}
            />
            <Button type="submit" isLoading={isSubmitting} isUppercase>
              Reset password
            </Button>
          </div>
        </Form>
      )}
    </Formik>
  );
};
