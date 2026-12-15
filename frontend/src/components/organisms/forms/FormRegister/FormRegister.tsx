import clsx from 'classnames';
import cntl from 'cntl';
import { Formik, Form } from 'formik';
import { useRouter } from 'next/router';

import { Button } from '@/components/atoms/buttons/Button';
import { FormikInput } from '@/components/atoms/forms/Input';
import registerSchema from '@/utils/forms/schemas/register.schemas';

export type FormRegisterProps = {
  className?: string;
  onSubmit: (values: FormRegisterValuesProps) => void;
};

export type FormRegisterValuesProps = {
  email: string;
  password: string;
  username?: string;
  name?: string;
  surname?: string;
  bio?: string;
  invite_code?: string | string[];
  confirmPassword?: string;
};

const rootStyles = cntl`
  form-register
`;

export const FormRegister = ({ className, onSubmit }: FormRegisterProps) => {
  const { query } = useRouter();
  const initialValues: FormRegisterValuesProps = {
    email: '',
    password: '',
    username: '',
    name: '',
    surname: '',
    bio: '',
    invite_code: query.invite || '',
    confirmPassword: '',
  };

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={registerSchema}
      enableReinitialize
      onSubmit={onSubmit}
    >
      {({ isSubmitting }) => (
        <Form className={clsx(rootStyles, className)}>
          <div className="space-y-18">
            {/* <FormikInput
                name="invite_code"
                label="Invite Code"
                placeholder="Enter Invite Code"
                readOnly={isSubmitting}
              /> */}
            <FormikInput
              name="username"
              label="@Nickname"
              isRequired
              placeholder="Enter @Name"
              readOnly={isSubmitting}
            />
            <FormikInput
              name="name"
              label="Name"
              isRequired
              placeholder="Enter Name"
              readOnly={isSubmitting}
            />
            <FormikInput
              name="surname"
              label="Surname"
              isRequired
              placeholder="Enter Surname"
              readOnly={isSubmitting}
            />
            <FormikInput
              name="email"
              label="Email address"
              isRequired
              type="email"
              placeholder="Enter Email"
              readOnly={isSubmitting}
            />
            <FormikInput
              name="bio"
              label="BIO"
              isRequired
              placeholder="Enter Bio"
              readOnly={isSubmitting}
            />
            <FormikInput
              name="password"
              label="Password"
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
            <Button
              type="submit"
              isLoading={isSubmitting}
              isUppercase
              category="startforfree"
            >
              Sign Up
            </Button>
          </div>
        </Form>
      )}
    </Formik>
  );
};

export default FormRegister;
