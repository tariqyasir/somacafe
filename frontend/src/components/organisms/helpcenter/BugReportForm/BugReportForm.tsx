import clsx from 'classnames';
import cntl from 'cntl';
import { Formik, Form } from 'formik';

import IconAndroid from '@/assets/icons/android.svg';
import IconApple from '@/assets/icons/apple.svg';
import IconBrave from '@/assets/icons/browser-brave.svg';
import IconChrome from '@/assets/icons/browser-chrome.svg';
import IconEdge from '@/assets/icons/browser-edge.svg';
import IconFirefox from '@/assets/icons/browser-firefox.svg';
import IconOpera from '@/assets/icons/browser-opera.svg';
import IconSafart from '@/assets/icons/browser-safari.svg';
import IconIdontKnow from '@/assets/icons/idontknow.svg';
import IconLinux from '@/assets/icons/linux.svg';
import IconPWA from '@/assets/icons/pwa.svg';
import IconWindows from '@/assets/icons/windows.svg';
import { Button } from '@/components/atoms/buttons/Button';
import { MessageError } from '@/components/atoms/common/MessageError';
import { FormikInput } from '@/components/atoms/forms/Input';
import { FormikSelect } from '@/components/atoms/forms/Select/FormikSelect';
import { Dropzone } from '@/components/molecules/common/Dropzone';
import { PreviewMedia } from '@/components/molecules/editor/Preview/components/PreviewMedia';
import { FormikHelpCenterDeviceUsage } from '@/components/molecules/helpcenter/HelpCenterDeviceUsage/FormikHelpCenterDeviceUsage';
import bugReportSchema from '@/utils/forms/schemas/bugReport.schemas';

export type BugReportFormProps = {
  className?: string;
  name?: string;
  email?: string;
  onSubmit: (values: BugReportFormValuesProps) => void;
};

export type BugReportFormValuesProps = {
  email: string;
  name: string;
  bugOption: string;
  system: string;
  browser: string;
  bugDescription: string;
  attachments: any[];
};

const rootStyles = cntl`
  form-register
  p-[16px]
`;

export const BugReportForm = ({
  className,
  onSubmit,
  email = '',
  name = '',
}: BugReportFormProps) => {
  const initialValues: BugReportFormValuesProps = {
    name,
    email,
    bugOption: '',
    system: '',
    browser: '',
    bugDescription: '',
    attachments: [],
  };

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={bugReportSchema}
      enableReinitialize
      onSubmit={onSubmit}
    >
      {({ isSubmitting, setFieldValue, values, errors, submitCount }) => (
        <Form className={clsx(rootStyles, className)}>
          <div className="space-y-24">
            <i className="text-primary text-[12px]">
              Remember the more information you provide on the issue the faster
              it is to resolve it. Did you know you can also mention our Support
              Account and post more details on the issue or send us a direct
              message in Soma
            </i>
            <FormikInput
              name="name"
              label="Name & Surname"
              isRequired
              placeholder="Your name"
              readOnly
            />
            <FormikInput
              name="email"
              label="This is where we'll contact you."
              isRequired
              placeholder="Your email"
              readOnly
            />
            <i className="text-primary text-[12px]">
              If you need to change the email address on your account please go
              to your profile and edit your information.
            </i>
            <p>Please tell us more?</p>
            <FormikSelect
              name="bugOption"
              options={[
                {
                  label: 'Please select',
                  value: '',
                },
                {
                  label: 'There is a bug when I want to post',
                  value: '1',
                },
                {
                  label: 'My timeline seems to be wrong',
                  value: '2',
                },
                {
                  label: 'I am not sure how searh is working',
                  value: '3',
                },
                {
                  label: 'I have an issue managing my Soma account',
                  value: '4',
                },
                {
                  label: 'I found an issue with Direct Messages',
                  value: '5',
                },
                {
                  label:
                    'I believe my Following/Follower numbers are not correct',
                  value: '6',
                },
                {
                  label: 'I want to disable my Soma Account',
                  value: '7',
                },
                {
                  label: 'My problem is something that is not listed here',
                  value: '8',
                },
              ]}
              label="Please tell us more"
            />
            <p>On which operating system are you?</p>
            <div className="flex flex-row w-full lg:space-x-16 space-x-4 justify-between">
              <FormikHelpCenterDeviceUsage
                name="system"
                value="windows"
                label="Windows"
                Icon={
                  <IconWindows className="fill-primary h-[14px] lg:h-[32px] max-w-full w-auto" />
                }
              />

              <FormikHelpCenterDeviceUsage
                name="system"
                value="linux"
                label="Linux"
                Icon={
                  <IconLinux className="fill-primary h-[14px] lg:h-[32px] max-w-full w-auto" />
                }
              />

              <FormikHelpCenterDeviceUsage
                name="system"
                value="ios"
                label="iOS"
                Icon={
                  <IconApple className="fill-primary h-[14px] lg:h-[32px] max-w-full w-auto" />
                }
              />

              <FormikHelpCenterDeviceUsage
                name="system"
                value="android"
                label="Android"
                Icon={
                  <IconAndroid className="fill-primary h-[14px] lg:h-[32px] max-w-full w-auto" />
                }
              />

              <FormikHelpCenterDeviceUsage
                name="system"
                value="other"
                label="Don't know"
                Icon={
                  <IconIdontKnow className="fill-yellow h-[14px] lg:h-[32px] max-w-full w-auto" />
                }
              />

              <FormikHelpCenterDeviceUsage
                name="system"
                value="pwa"
                label="PWA"
                Icon={
                  <IconPWA className="h-[14px] lg:h-[32px] max-w-full w-auto" />
                }
              />
            </div>

            {errors.system && submitCount !== 0 && (
              <MessageError>{errors.system}</MessageError>
            )}

            <p className="mt-[24px]">Where are you experiencing this issue?</p>
            <div className="flex flex-row w-full lg:space-x-16 space-x-4 justify-between">
              <FormikHelpCenterDeviceUsage
                name="browser"
                value="brave"
                label="Brave"
                Icon={
                  <IconBrave className="fill-primary h-[14px] lg:h-[32px] max-w-full w-auto" />
                }
              />

              <FormikHelpCenterDeviceUsage
                name="browser"
                value="chrome"
                label="Chrome"
                Icon={
                  <IconChrome className="fill-primary h-[14px] lg:h-[32px] max-w-full w-auto" />
                }
              />

              <FormikHelpCenterDeviceUsage
                name="browser"
                value="edge"
                label="Edge"
                Icon={
                  <IconEdge className="fill-primary h-[14px] lg:h-[32px] max-w-full w-auto" />
                }
              />

              <FormikHelpCenterDeviceUsage
                name="browser"
                value="firefox"
                label="Firefox"
                Icon={
                  <IconFirefox className="fill-primary h-[14px] lg:h-[32px] max-w-full w-auto" />
                }
              />
              <FormikHelpCenterDeviceUsage
                name="browser"
                value="opera"
                label="Opera"
                Icon={
                  <IconOpera className="fill-primary h-[14px] lg:h-[32px] max-w-full w-auto" />
                }
              />
              <FormikHelpCenterDeviceUsage
                name="browser"
                value="safari"
                label="Safari"
                Icon={
                  <IconSafart className="fill-primary h-[14px] lg:h-[32px] max-w-full w-auto" />
                }
              />
            </div>

            {errors.browser && submitCount !== 0 && (
              <MessageError>{errors.browser}</MessageError>
            )}

            <FormikInput
              name="bugDescription"
              label="Describe the problem you’re having"
              isRequired
              textarea
              style={{ minHeight: 100 }}
              placeholder="Enter description"
              readOnly={isSubmitting}
            />
            <i className="text-primary text-[12px]">
              Please include as many details as possible about what&apos;s
              happening.
            </i>
            {values.attachments.length === 0 && (
              <Dropzone
                onDrop={(files) => {
                  const newValue = [...values.attachments, ...files];
                  setFieldValue('attachments', newValue);
                }}
              />
            )}
            {errors.attachments && submitCount !== 0 && (
              <MessageError>{errors.attachments}</MessageError>
            )}

            <PreviewMedia />
            <i className="text-primary text-[12px]">
              Share screenshots or other images to help us understand the issue
              you&apos;re having on Soma.
            </i>
            <Button
              type="submit"
              isLoading={isSubmitting}
              isUppercase
              className="mt-[24px]"
            >
              Submit
            </Button>
          </div>
        </Form>
      )}
    </Formik>
  );
};

export default BugReportForm;
