import clsx from 'classnames';
import cntl from 'cntl';
import { Formik, Form } from 'formik';

import { Button } from '@/components/atoms/buttons/Button';
import { FormikInput } from '@/components/atoms/forms/Input';
import editRoomSchema from '@/utils/forms/schemas/editRoom.schemas';

export type FormEditRoomProps = {
  className?: string;
  onSubmit: (name?: string) => void;
  initialValues: FormEditRoomValuesProps;
};

export type FormEditRoomValuesProps = {
  name?: string;
};

const rootStyles = cntl`
  form-login
`;

export const FormEditRoom = ({
  className,
  initialValues,
  onSubmit,
}: FormEditRoomProps) => {
  function handleFormikSubmit(values: FormEditRoomValuesProps) {
    return onSubmit(values.name);
  }
  return (
    <Formik
      initialValues={initialValues}
      validationSchema={editRoomSchema}
      enableReinitialize
      onSubmit={handleFormikSubmit}
    >
      {({ isSubmitting, dirty }) => (
        <Form className={clsx(rootStyles, className)}>
          <div className="space-x-[8px] flex items-start">
            <FormikInput
              name="name"
              className="w-full"
              id="name"
              isRequired
              placeholder="Enter room name"
              readOnly={isSubmitting}
            />

            <Button
              isDisabled={!dirty}
              isAuto
              type="submit"
              isLoading={isSubmitting}
              isUppercase
            >
              Update
            </Button>
          </div>
        </Form>
      )}
    </Formik>
  );
};

export default FormEditRoom;
