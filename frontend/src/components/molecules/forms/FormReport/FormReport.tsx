import classNames from 'classnames';
import cntl from 'cntl';
import { Formik, Form } from 'formik';
import { toast } from 'react-toastify';

import { Button } from '@/components/atoms/buttons/Button';
import { FormikInput } from '@/components/atoms/forms/Input';
import { useUserActions } from '@/query/useUser';
import reportSchema from '@/utils/forms/schemas/report.schemas';

type FormReportProps = {
  className?: string;
  postId: string;
  onSubmit: (values: any) => void;
};

const rootStyles = cntl`
  form-report
  space-y-16
`;

export const FormReport = ({
  className,
  postId,
  onSubmit,
}: FormReportProps) => {
  return (
    <Formik
      validationSchema={reportSchema}
      onSubmit={onSubmit}
      enableReinitialize
      initialValues={{ post: postId, reason: '' }}
    >
      {({ isSubmitting }) => (
        <Form className={classNames(rootStyles, className)}>
          <FormikInput placeholder="Enter reason" name="reason" />
          <Button type="submit" isLoading={isSubmitting}>
            Report
          </Button>
        </Form>
      )}
    </Formik>
  );
};

type FormReportQueryProps = {
  className?: string;
  postId: string;
  onSuccess: () => void;
  username: string;
};

export const FormReportQuery = (props: FormReportQueryProps) => {
  const { report } = useUserActions();

  return (
    <FormReport
      onSubmit={async (values) => {
        await report.mutateAsync(values);
        toast(`We have received your report on @${props.username}`, {
          type: 'info',
          autoClose: 3000,
        });
        props.onSuccess();
      }}
      {...props}
    />
  );
};
