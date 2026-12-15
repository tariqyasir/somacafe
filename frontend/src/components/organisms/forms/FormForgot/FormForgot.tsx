import { ReactNode } from 'react';

import clsx from 'classnames';
import cntl from 'cntl';
import { Formik, Form } from 'formik';

import { Button } from '@/components/atoms/buttons/Button';
import { FormikInput } from '@/components/atoms/forms/Input';
import forgotSchema from '@/utils/forms/schemas/forgot.schemas';

export type FormForgotProps = {
  className?: string;
  children?: string | ReactNode;
  onSubmit: (value: FormForgotValuesProps) => void;
};

export type FormForgotValuesProps = {
  email: string;
};

const rootStyles = cntl`
  form-forgot
`;

export const FormForgot = ({ className, onSubmit }: FormForgotProps) => {
  const initialValues: FormForgotValuesProps = {
    email: '',
  };

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={forgotSchema}
      onSubmit={onSubmit}
    >
      {({ isSubmitting }) => (
        <Form className={clsx(rootStyles, className)}>
          <div className="space-y-24">
            <FormikInput
              name="email"
              id="email"
              label="E-Mail Address"
              isRequired
              type="email"
              placeholder="Enter Email"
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
