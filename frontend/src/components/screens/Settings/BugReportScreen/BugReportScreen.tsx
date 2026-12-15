import { FunctionComponent } from 'react';

import { useRouter } from 'next/router';
import { useMutation } from 'react-query';
import { toast } from 'react-toastify';

import { Meta } from '@/components/layout/Meta';
import { SettingsLayout } from '@/components/layout/SettingsLayout';
import {
  BugReportForm,
  BugReportFormValuesProps,
} from '@/components/organisms/helpcenter/BugReportForm';
import { useSession } from '@/query/useSession';
import API from '@/service/api';
import paths from '@/utils/constants/paths.constants';

export type BugReportScreenProps = {
  className?: string;
};

function getFormData(values: BugReportFormValuesProps) {
  const formData = new FormData();

  if (values.bugOption) formData.append('bugOption', values.bugOption);
  if (values.system) formData.append('system', values.system);
  if (values.browser) formData.append('browser', values.browser);
  if (values.bugDescription)
    formData.append('bugDescription', values.bugDescription);
  if (values.attachments) {
    values.attachments.forEach((file: any) => {
      formData.append('attachments[]', file, file.name);
    });
  }

  return formData;
}

export const BugReportScreen: FunctionComponent<BugReportScreenProps> = () => {
  const { data } = useSession();
  const { push } = useRouter();
  const { mutateAsync } = useMutation(
    async (values: BugReportFormValuesProps) => {
      return API.post(`/bug/v1/report`, getFormData(values));
    },
    {
      onSuccess: () => {
        toast('Thank you!', { type: 'success' });
        push(paths.home);
      },
    }
  );

  return (
    <SettingsLayout
      title="Report a Bug"
      meta={<Meta title="Report a Bug" description="Report a Bug" />}
      active="bug"
    >
      <BugReportForm
        name={data?.user.displayName}
        email={data?.user.email}
        onSubmit={mutateAsync}
      />
    </SettingsLayout>
  );
};

export default BugReportScreen;
