import { ReactNode, useState, useRef } from 'react';

import classNames from 'classnames';
import cntl from 'cntl';
import { Formik, Form } from 'formik';

import IconEmoji from '@/assets/icons/emojipicker.svg';
import { Button } from '@/components/atoms/buttons/Button';
import { ButtonIcon } from '@/components/atoms/buttons/ButtonIcon';
import { PreviewURL } from '@/components/molecules/editor/Preview/components/PreviewURL';
import { Wysiwyg } from '@/components/molecules/editor/Wysiwyg';

export type FormMessagesProps = {
  className?: string;
  children?: string | ReactNode;
  content: string;
  onSubmit: (message: string) => void;
};

const rootStyles = cntl`
  form-messages
`;

export const FormMessages = ({
  className,
  content,
  onSubmit,
}: FormMessagesProps) => {
  const [editor, setEditor] = useState<any>(null);
  const formikRef = useRef<any>(null);

  return (
    <Formik
      innerRef={formikRef}
      onSubmit={async (values, formik) => {
        await onSubmit(values.content);

        formik.resetForm();
      }}
      initialValues={{
        content,
      }}
    >
      {({ setFieldValue, values, isSubmitting }) => (
        <Form className={classNames(rootStyles, className)}>
          <div className="flex justify-center flex-col">
            <PreviewURL />
          </div>
          <div className="flex items-end space-x-[4px] text-dark">
            <ButtonIcon
              icon={<IconEmoji />}
              onClick={() => {
                editor?.editorManager?.execCommand?.('mceEmoticons');
              }}
            />
            <div className="w-full max-h-[200px] overflow-auto bg-white min-h-[36px] rounded-[20px] px-[16px] py-[6px] border text-[14px]">
              <Wysiwyg
                placeholder="Type a message"
                id="message editor"
                onInit={(el: any) => setEditor(el)}
                value={values.content}
                initialValue={content}
                onChange={(value) => {
                  setFieldValue('content', value);
                }}
                onChangeText={(value) => {
                  setFieldValue('contentText', value);
                }}
              />
            </div>
            <Button
              isAuto
              isLoading={isSubmitting}
              isUppercase
              size="sm"
              type="submit"
              isDisabled={!values.content.trim()} // Disable if content is empty or contains only whitespace
            >
              {content ? 'Edit' : 'Send'}
            </Button>
          </div>
        </Form>
      )}
    </Formik>
  );
};
