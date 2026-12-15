import clsx from 'classnames';
import cntl from 'cntl';
import { Formik, Form } from 'formik';

import IconContactUs from '@/assets/icons/contact-us.svg';
import { Button } from '@/components/atoms/buttons/Button';
import { FormikInput } from '@/components/atoms/forms/Input';
import { useAuth } from '@/query/useAuth';
import contactSchema from '@/utils/forms/schemas/contact.schemas';

export type FormContactUsProps = {
  className?: string;
  onSubmit: (values: FormContactUsValueProps) => any;
};

export type FormContactUsValueProps = {
  email: string;
  name: string;
  message: string;
};

const rootStyles = cntl`
form-invite-friends
max-w-[400px]
m-auto
`;

export const FormContactUs = ({ className, onSubmit }: FormContactUsProps) => {
  const initialValues: FormContactUsValueProps = {
    email: '',
    name: '',
    message: '',
  };

  async function handleSubmitFormik(
    values: FormContactUsValueProps,
    formik: any
  ) {
    await onSubmit(values).then((data: any) => {
      formik.resetForm();
      return data;
    });
  }

  return (
    <Formik
      validationSchema={contactSchema}
      initialValues={initialValues}
      onSubmit={handleSubmitFormik}
    >
      {({ isSubmitting }) => (
        <Form className={clsx(rootStyles, className)}>
          <div className="space-y-24">
            <FormikInput
              name="name"
              id="name"
              label="Your name?"
              isRequired
              type="name"
              placeholder="Your name?"
              readOnly={isSubmitting}
            />
            <FormikInput
              name="email"
              id="email"
              label="Your  email address?"
              isRequired
              type="email"
              placeholder="Your email address?"
              readOnly={isSubmitting}
            />
            <FormikInput
              name="message"
              id="message"
              label="Your message"
              isRequired
              type="message"
              placeholder="Your message"
              readOnly={isSubmitting}
            />
            <Button
              type="submit"
              isLoading={isSubmitting}
              className="mb-24"
              iconBefore={<IconContactUs />}
            >
              Send Mesasage
            </Button>
          </div>
        </Form>
      )}
    </Formik>
  );
};

export const FormContactUsQuery = () => {
  const { contact } = useAuth();
  return <FormContactUs onSubmit={contact} />;
};

export default FormContactUs;
