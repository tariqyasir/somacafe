import { ReactNode } from 'react';

import clsx from 'classnames';
import cntl from 'cntl';
import { Formik, Form } from 'formik';

import IconPassword from '@/assets/icons/security.svg';
import { Button } from '@/components/atoms/buttons/Button';
import { Title } from '@/components/atoms/common/Title';
import { FormikInput } from '@/components/atoms/forms/Input';
import { useAuth } from '@/query/useAuth';

import changePasswordSchema from './schema';

export type FormChangePasswordProps = {
  className?: string;
  children?: string | ReactNode;
  onSubmit?: (value: FormChangePasswordValuesProps) => void;
};

export type FormChangePasswordValuesProps = {
  oldPassword: string;
  newPassword: string;
  confirmPassword: string;
};

const rootStyles = cntl`
  form-reset
`;

export const FormChangePassword = ({ className }: FormChangePasswordProps) => {
  const { changePassword } = useAuth();
  const initialValues: FormChangePasswordValuesProps = {
    oldPassword: '',
    newPassword: '',
    confirmPassword: '',
  };

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={changePasswordSchema}
      onSubmit={async (data, formik) => {
        return changePassword({
          ...data,
          reset: formik.resetForm,
        });
      }}
    >
      {({ isSubmitting }) => (
        <Form className={clsx(rootStyles, className)}>
          <Title className="mb-[24px]" icon={<IconPassword />}>
            Change Password
          </Title>

          <div className="space-y-24">
            <FormikInput
              name="oldPassword"
              label="Old Password"
              isRequired
              type="password"
              placeholder="Enter Old Password"
              readOnly={isSubmitting}
            />
            <FormikInput
              name="newPassword"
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
              Change password
            </Button>
          </div>
        </Form>
      )}
    </Formik>
  );
};
