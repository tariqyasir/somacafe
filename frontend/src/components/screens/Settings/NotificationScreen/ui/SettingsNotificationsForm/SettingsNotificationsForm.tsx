import classNames from 'classnames';
import cntl from 'cntl';
import { Formik, Form } from 'formik';

import { FormikCheckbox } from '@/components/atoms/forms/Checkbox';
import { SettingsInformationText } from '@/components/atoms/typography/SettingsInformationText';
import {
  useNotificationsSettings,
  useNotificationsActions,
} from '@/query/useNotifications';

export type SettingsNotificationsFormProps = {
  className?: string;
  onSubmit?: (values: any) => void;
  initialValues?: SettingsNotificationsFormValuesProps;
};

export type SettingsNotificationsFormValuesProps = {
  mentions: boolean;
  shares: boolean;
  likes: boolean;
  replies: boolean;
  follower: boolean;
  message: boolean;
};

const rootStyles = cntl`
  settings-notifications-form
`;

export const SettingsNotificationsForm = ({
  className,
  initialValues,
  onSubmit,
}: SettingsNotificationsFormProps) => {
  function handleFormikSubmit(values: any) {
    if (onSubmit) {
      onSubmit(values);
    }
  }

  return (
    <Formik
      initialValues={
        initialValues || {
          mentions: false,
          shares: false,
          likes: false,
          replies: false,
          follower: false,
          messages: false,
        }
      }
      enableReinitialize
      onSubmit={handleFormikSubmit}
    >
      {({ handleSubmit }) => (
        <Form className={classNames(rootStyles, className)}>
          <div className="lg:p-16">
            <p className="mb-12">
              Get notifications you care about, where and when you want to see
              them. We may still notify you about updates to Soma or your
              account. You also may receive additional emails from Soma. Use the
              unsubscribe link included in each email to disable specific
              notifications.
            </p>

            <div className="flex items-center space-x-[8px] w-full py-[16px]">
              <FormikCheckbox
                onChange={() => handleSubmit()}
                name="mentions"
                id="mentions"
              />
              <SettingsInformationText
                summary={'Mentions'}
                WarningText={'When someone mentions you.'}
              />
            </div>

            <div className="flex items-center space-x-[8px] w-full py-[16px]">
              <FormikCheckbox
                onChange={() => handleSubmit()}
                name="shares"
                id="shares"
              />

              <SettingsInformationText
                summary={'Repost/Quoted'}
                WarningText={'When someone shares your post.'}
              />
            </div>

            <div className="flex items-center space-x-[8px] w-full py-[16px]">
              <FormikCheckbox
                onChange={() => handleSubmit()}
                name="likes"
                id="likes"
              />
              <SettingsInformationText
                summary={'Likes'}
                WarningText={'When someone likes your post.'}
              />
            </div>

            <div className="flex items-center space-x-[8px] w-full py-[16px]">
              <FormikCheckbox
                onChange={() => handleSubmit()}
                name="replies"
                id="replies"
              />
              <SettingsInformationText
                summary={'Replies'}
                WarningText={'When someone replies to your post.'}
              />
            </div>

            <div className="flex items-center space-x-[8px] w-full py-[16px]">
              <FormikCheckbox
                onChange={() => handleSubmit()}
                name="follower"
                id="follower"
              />

              <SettingsInformationText
                summary={'Follower'}
                WarningText={'When someone follows you.'}
              />
            </div>

            <div className="flex items-center space-x-[8px] w-full py-[16px]">
              <FormikCheckbox
                onChange={() => handleSubmit()}
                name="messages"
                id="messages"
              />
              <SettingsInformationText
                summary={'Message'}
                WarningText={'When someone sends you a message.'}
              />
            </div>
          </div>
        </Form>
      )}
    </Formik>
  );
};

export const SettingsNotificationsFormQuery = () => {
  const { data } = useNotificationsSettings();
  const { save } = useNotificationsActions();

  return (
    <SettingsNotificationsForm
      initialValues={data}
      onSubmit={save.mutateAsync}
    />
  );
};
