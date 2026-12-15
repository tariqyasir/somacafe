import clsx from 'classnames';
import cntl from 'cntl';
import { Formik, Form } from 'formik';

import { Button } from '@/components/atoms/buttons/Button';
import { FormikInput } from '@/components/atoms/forms/Input';
import { ProfileImages } from '@/components/molecules/profile/ProfileImages';
import { useProfile, useProfileActions } from '@/query/useProfile';
import editProfileSchema from '@/utils/forms/schemas/editProfile.schemas';

export type FormEditProfileProps = {
  onSubmit: (values: FormEditProfileValuesProps) => void;
  initialValues?: FormEditProfileValuesProps;
};

export type FormEditProfileValuesProps = {
  bio: string;
  name: string;
  raw_profile_background: string;
  raw_ava_src: string;
  email: string;
};

const rootStyles = cntl`
  form-login
`;

export const FormEditProfile = ({
  onSubmit,
  initialValues = {
    bio: '',
    name: '',
    raw_profile_background: '',
    raw_ava_src: '',
    email: '',
  },
}: FormEditProfileProps) => {
  function handleFormikSubmit(values: FormEditProfileValuesProps) {
    return onSubmit(values);
  }

  return (
    <Formik
      initialValues={initialValues}
      enableReinitialize
      validationSchema={editProfileSchema}
      onSubmit={handleFormikSubmit}
    >
      {({ isSubmitting, setFieldValue, values }) => (
        <Form className={clsx(rootStyles)}>
          <ProfileImages
            backgroundImage={values.raw_profile_background}
            avatarImage={values.raw_ava_src}
            setFieldValue={setFieldValue}
            isSpacing
          />
          <div className="space-y-24">
            <FormikInput
              name="name"
              label="Name & Surname"
              isRequired
              placeholder="Enter Name & Surname"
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
              name="email"
              label="Email"
              isRequired
              placeholder="Enter Email"
              readOnly={isSubmitting}
            />

            <Button type="submit" isLoading={isSubmitting}>
              Save
            </Button>
          </div>
        </Form>
      )}
    </Formik>
  );
};

export const FormEditProfileQuery = ({
  onSuccess,
}: {
  onSuccess: () => void;
}) => {
  const { edit } = useProfileActions();
  const { data } = useProfile();

  return (
    <FormEditProfile
      initialValues={{
        bio: data?.bio,
        name: data?.displayName,
        raw_profile_background: data?.profile_background_url,
        raw_ava_src: data?.ava_src,
        email: data?.email,
      }}
      onSubmit={async (values) => {
        await edit.mutateAsync(values);
        onSuccess();
      }}
    />
  );
};
