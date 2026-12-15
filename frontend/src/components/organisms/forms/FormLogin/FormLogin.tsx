import clsx from 'classnames';
import cntl from 'cntl';
import { Formik, Form } from 'formik';

import { Button } from '@/components/atoms/buttons/Button';
import { Link } from '@/components/atoms/common/Link';
import { FormikCheckbox } from '@/components/atoms/forms/Checkbox';
import { FormikInput } from '@/components/atoms/forms/Input';
import paths from '@/utils/constants/paths.constants';
import loginSchema from '@/utils/forms/schemas/login.schemas';

export type FormLoginProps = {
  className?: string;
  onSubmit: (values: FormLoginValuesProps) => void;
  onClickRegister?: () => void;
};

export type FormLoginValuesProps = {
  email: string;
  password: string;
  rememberMe: boolean;
};

const rootStyles = cntl`
  form-login
  z-0
`;

export const FormLogin = ({
  className,
  onSubmit,
  onClickRegister,
}: FormLoginProps) => {
  const initialValues: FormLoginValuesProps = {
    email: '',
    password: '',
    rememberMe: true,
  };
  function handleFormikSubmit(values: FormLoginValuesProps) {
    return onSubmit(values);
  }
  return (
    <Formik
      initialValues={initialValues}
      validationSchema={loginSchema}
      onSubmit={handleFormikSubmit}
    >
      {({ isSubmitting }) => (
        <Form className={clsx(rootStyles, className)}>
          <div className="space-y-18">
            <FormikInput
              name="email"
              id="email"
              label="Email address"
              isRequired
              type="email"
              placeholder="Enter Email"
              readOnly={isSubmitting}
            />
            <FormikInput
              labelSibling={
                <Link isLinkStyle to={paths.forgot}>
                  Forgot password?
                </Link>
              }
              name="password"
              id="password"
              label="Password"
              isRequired
              type="password"
              placeholder="Enter Password"
              readOnly={isSubmitting}
            />
            <div className="flex flex-row space-x-12">
              <div>
                <FormikCheckbox id="remember" name="rememberMe" />
              </div>
              <div>Remember Me</div>
            </div>

            <Button type="submit" isLoading={isSubmitting} isUppercase>
              Log in
            </Button>

            <div>Do not have an account?</div>
            <Button
              type="button"
              category="startforfree"
              onClick={onClickRegister}
              isUppercase
            >
              Register
            </Button>
          </div>
        </Form>
      )}
    </Formik>
  );
};

export default FormLogin;
