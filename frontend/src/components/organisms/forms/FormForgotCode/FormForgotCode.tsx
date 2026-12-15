import { ReactNode } from 'react';

import clsx from 'classnames';
import cntl from 'cntl';
import { Formik, Form } from 'formik';

import { Button } from '@/components/atoms/buttons/Button';
import { FormikInput } from '@/components/atoms/forms/Input';
import forgotcodeSchema from '@/utils/forms/schemas/forgotcode.schemas';

export type FormForgotCodeProps = {
  className?: string;
  children?: string | ReactNode;
  onSubmit: (value: FormForgotCodeValuesProps) => void;
};

export type FormForgotCodeValuesProps = {
  code: string;
};

const rootStyles = cntl`
  form-forgot-code
`;

export const FormForgotCode = ({
  className,
  onSubmit,
}: FormForgotCodeProps) => {
  const initialValues: FormForgotCodeValuesProps = {
    code: '',
  };

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={forgotcodeSchema}
      onSubmit={onSubmit}
    >
      {({ isSubmitting }) => (
        <Form className={clsx(rootStyles, className)}>
          <div className="space-y-24">
            <FormikInput
              name="code"
              label="Reset password code"
              isRequired
              placeholder="Enter Reset Code"
              readOnly={isSubmitting}
            />
            <Button type="submit" isLoading={isSubmitting} isUppercase>
              Next
            </Button>
          </div>
        </Form>
      )}
    </Formik>
  );
};
