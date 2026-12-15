import classNames from 'classnames';
import { Formik, Form } from 'formik';

import IconFile from '@/assets/icons/file.svg';
import { Button } from '@/components/atoms/buttons/Button';
import { FormikInput } from '@/components/atoms/forms/Input';
import { useEmojiActions } from '@/query/useEmoji';

import { EmojiFormUploadStep1 } from '../EmojiFormUploadStep1';

export type EmojiFormUploadProps = {
  className?: string;
};

export interface EmojiForm {
  emoji: any;
  name: string;
}

export const EmojiFormUpload = ({ className }: EmojiFormUploadProps) => {
  const initialValues = {
    emoji: '',
    name: '',
  } as EmojiForm;
  const { upload } = useEmojiActions();

  function handleSubmit(values: EmojiForm, formik: any) {
    return upload.mutateAsync(values).then(() => {
      formik.resetForm();
    });
  }

  return (
    <Formik initialValues={initialValues} onSubmit={handleSubmit}>
      {({ setFieldValue, values, isSubmitting }) => (
        <Form className={classNames('space-y-[30px]', className)}>
          <div>
            <div className="text-[18px] font-bold mb-[8px]">
              <div className="w-[20px] inline-block">1.</div>
              Upload an image
            </div>
            <div className="pl-[20px]">
              <div className="text-dark/75 dark:text-lightgrey mb-[16px]">
                Square images under 128KB and with transparent backgrounds work
                best. If your image is too large, we&apos;ll try to resize it
                for you.
              </div>
              <div className="flex space-x-[16px]">
                <div className="flex space-x-[8px]">
                  <div className="bg-dark border border-dark-lighten w-[50px] h-[50px] relative flex items-center justify-center">
                    {values.emoji ? (
                      <img
                        className="max-h-[30px] max-w-[30px]"
                        src={URL.createObjectURL(values.emoji)}
                        alt="darkpreview"
                      />
                    ) : (
                      <IconFile className="fill-current text-white max-h-[30px] max-w-[30px]" />
                    )}
                  </div>
                  <div className="bg-white border border-white-darken w-[50px] h-[50px] relative flex items-center justify-center">
                    {values.emoji ? (
                      <img
                        className="max-h-[30px] max-w-[30px]"
                        src={URL.createObjectURL(values.emoji)}
                        alt="whitepreview"
                      />
                    ) : (
                      <IconFile className="fill-current text-dark max-h-[30px] max-w-[30px]" />
                    )}
                  </div>
                </div>
                <EmojiFormUploadStep1
                  className="flex-1"
                  isDisabled={isSubmitting}
                  onDrop={(files) => {
                    setFieldValue('emoji', files[0]);
                  }}
                />
              </div>
            </div>
          </div>
          <div>
            <div className="text-[18px] font-bold mb-[8px]">
              <div className="w-[20px] inline-block">2.</div>
              Give it a name
            </div>
            <div className="pl-[20px]">
              <div className="text-dark/75 dark:text-lightgrey mb-[16px]">
                This is also what you&apos;ll type to add this emoji to your
                messages.
              </div>
              <FormikInput name="name" placeholder="Emoji name" />
            </div>
          </div>

          <Button
            isDisabled={!values.emoji || !values.name}
            isLoading={isSubmitting}
            type="submit"
          >
            Add emoji
          </Button>
        </Form>
      )}
    </Formik>
  );
};
