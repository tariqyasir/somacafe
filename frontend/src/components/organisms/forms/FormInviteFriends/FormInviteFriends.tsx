import clsx from 'classnames';
import cntl from 'cntl';
import { Formik, Form } from 'formik';

import IconNewUser from '@/assets/icons/newuser.svg';
import { Button } from '@/components/atoms/buttons/Button';
import { FormikInput } from '@/components/atoms/forms/Input';
import { useInviteActions } from '@/query/useInvite';
import inviteSchema from '@/utils/forms/schemas/invite.schemas';

export type FormInviteFriendsProps = {
  className?: string;
  onSubmit: (values: FormInviteFriendsValuesProps, formik: any) => void;
};

export type FormInviteFriendsValuesProps = {
  email: string;
  name: string;
};

const rootStyles = cntl`
form-invite-friends
`;

export const FormInviteFriends = ({
  className,
  onSubmit,
}: FormInviteFriendsProps) => {
  const initialValues: FormInviteFriendsValuesProps = {
    email: '',
    name: '',
  };

  function handleFormikSubmit(
    values: FormInviteFriendsValuesProps,
    formik: any
  ) {
    return onSubmit(values, formik);
  }
  return (
    <Formik
      validationSchema={inviteSchema}
      initialValues={initialValues}
      onSubmit={handleFormikSubmit}
    >
      {({ isSubmitting }) => (
        <Form className={clsx(rootStyles, className)}>
          <div className="space-y-24">
            <FormikInput
              name="name"
              id="name"
              label="Your friend's name?"
              isRequired
              type="name"
              placeholder="Your friend's name?"
              readOnly={isSubmitting}
            />
            <FormikInput
              name="email"
              id="email"
              label="Your friend's email address?"
              isRequired
              type="email"
              placeholder="Your friend's email address?"
              readOnly={isSubmitting}
            />
            <Button
              type="submit"
              className="mb-24 rounded-[5px]"
              isLoading={isSubmitting}
              iconBefore={<IconNewUser />}
            >
              Invite Friend
            </Button>
          </div>
        </Form>
      )}
    </Formik>
  );
};

export const FormInviteFriendsQuery = ({
  onSuccess,
}: {
  onSuccess?: () => void;
}) => {
  const { invite } = useInviteActions();

  return (
    <FormInviteFriends
      onSubmit={async (values: FormInviteFriendsValuesProps, formik) => {
        await invite
          .mutateAsync(values)
          .then(() => onSuccess && onSuccess())
          .catch((error) => {
            formik.setFieldError('email', error.response.data.message);
          });
      }}
    />
  );
};
