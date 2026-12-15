import clsx from 'classnames';
import cntl from 'cntl';
import { Formik, Form } from 'formik';

import { Button } from '@/components/atoms/buttons/Button';
import { FormikInput } from '@/components/atoms/forms/Input';

export type AddNewCardFormProps = {
  className?: string;
  onSubmit: (values: AddNewCardFormValuesProps) => void;
};

export type AddNewCardFormValuesProps = {
  email: string;
  password: string;
};

const rootStyles = cntl`
  add-new-card-form
`;

export const AddNewCardForm = ({
  className,
  onSubmit,
}: AddNewCardFormProps) => {
  const initialValues: AddNewCardFormValuesProps = { email: '', password: '' };
  function handleFormikSubmit(values: AddNewCardFormValuesProps) {
    return onSubmit(values);
  }
  return (
    <Formik initialValues={initialValues} onSubmit={handleFormikSubmit}>
      {({ isSubmitting }) => (
        <Form className={clsx(rootStyles, className)}>
          <div className="space-y-12">
            <div>
              <FormikInput
                name="name"
                id="name"
                label="Name & Surname"
                isRequired
                type="name"
                placeholder="Enter your name & surname"
                readOnly={isSubmitting}
              />
            </div>
            <div>
              <FormikInput
                name="address"
                id="address"
                label="Address"
                isRequired
                type="address"
                placeholder="Enter your address"
                readOnly={isSubmitting}
              />
            </div>
            <div className="flex flex-row w-full justify-between">
              <div>
                <FormikInput
                  name="zip"
                  id="zip"
                  label="Zip Code"
                  isRequired
                  type="zip"
                  placeholder="Enter zip code"
                  readOnly={isSubmitting}
                />
              </div>
              <div>
                <FormikInput
                  name="city"
                  id="city"
                  label="City"
                  isRequired
                  type="city"
                  placeholder="Enter city"
                  readOnly={isSubmitting}
                />
              </div>
            </div>
            <div>
              <FormikInput
                name="country"
                id="country"
                label="Country"
                isRequired
                type="country"
                placeholder="Enter country"
                readOnly={isSubmitting}
              />
            </div>
            <div>
              <FormikInput
                name="cardnumber"
                id="cardnumber"
                label="Card Number"
                isRequired
                type="cardnumber"
                placeholder="Enter card number"
                readOnly={isSubmitting}
              />
            </div>
            <div className="flex flex-row w-full justify-between">
              <div>
                <FormikInput
                  name="expiry"
                  id="expiry"
                  label="Card Expiry"
                  isRequired
                  type="expiry"
                  placeholder="Enter card expiry"
                  readOnly={isSubmitting}
                />
              </div>
              <div>
                <FormikInput
                  name="ccv"
                  id="ccv"
                  label="CCV"
                  isRequired
                  type="ccv"
                  placeholder="Enter ccv"
                  readOnly={isSubmitting}
                />
              </div>
            </div>
            <div>
              <Button type="submit" isLoading={isSubmitting} isUppercase>
                Add New Card
              </Button>
            </div>
          </div>
        </Form>
      )}
    </Formik>
  );
};

export default AddNewCardForm;
