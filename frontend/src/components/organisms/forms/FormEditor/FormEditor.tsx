import { useState, useRef } from 'react';

import classNames from 'classnames';
import { formatISO, add } from 'date-fns';
import { Formik, Form } from 'formik';
import { useRouter } from 'next/router';
import { useDropzone } from 'react-dropzone';

import IconEmoji from '@/assets/icons/emojipicker.svg';
import IconPoll from '@/assets/icons/poll.svg';
import UploadIcon from '@/assets/icons/uploadimages.svg';
import { Button } from '@/components/atoms/buttons/Button';
import { ButtonIcon } from '@/components/atoms/buttons/ButtonIcon';
import { CharacterCounter } from '@/components/molecules/editor/CharacterCounter';
import {
  EditorPoll,
  PollLengthValueTypes,
} from '@/components/molecules/editor/EditorPoll';
import { PreviewGif } from '@/components/molecules/editor/Preview/components/PreviewGif';
import { PreviewMedia } from '@/components/molecules/editor/Preview/components/PreviewMedia';
import { PreviewURL } from '@/components/molecules/editor/Preview/components/PreviewURL';
import { PrivacyPicker } from '@/components/molecules/editor/PrivacyPicker';
import { Wysiwyg } from '@/components/molecules/editor/Wysiwyg';
import { PostModalVideo } from '@/components/molecules/posts/PostModalVideo';
import { usePostActions } from '@/query/usePosts';
import paths from '@/utils/constants/paths.constants';
import { getPostPlaceholder } from '@/utils/helpers/getPostPlaceholder';

export type PollTypes = {
  expireAt: string | PollLengthValueTypes;
  options: string[];
};

export type FormEditorProps = {
  className?: string;
  onSubmit: (values: any, formik: any) => void;
  isEdit?: boolean;
  initialValues?: EditorFormTypes;
  id: string;
};

export type EditorFormTypes = {
  content?: string;
  contentText?: string;
  attachments?: string[];
  privacy?: number | string;
  parentPostHash?: string | null;
  gif?: string | null;
  type?: 'post' | 'comment' | 'quote' | 'share' | any;
  poll?: null | PollTypes;
};

const defaultValues = {
  content: '',
  contentText: '',
  attachments: [],
  privacy: '0',
  parentPostHash: null,
  gif: '',
  type: 'post',
  poll: {
    expireAt: {
      days: 1,
      hours: 0,
      minutes: 0,
    },
    options: ['', ''],
  },
} as EditorFormTypes;

export const FormEditor = ({
  onSubmit,
  isEdit,
  initialValues,
  id,
}: FormEditorProps) => {
  const [editor, setEditor] = useState<any>(null);
  const formikRef = useRef<any>(null);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState<boolean>(false);
  const [uploadedVideo, setUploadedVideo] = useState<any>(null);

  const handleVideoModalOpen = () => {
    setIsVideoModalOpen(true);
  };
  const handleVideoModalClose = () => {
    setIsVideoModalOpen(false);
  };

  const { getRootProps, getInputProps, open, isDragAccept, isDragReject } =
    useDropzone({
      noClick: true,
      onDrop: (values: any) => {
        let isVideoIncluded = false;

        if (values[0].type.startsWith('video/')) {
          handleVideoModalOpen();
          setUploadedVideo(values[0]);
          isVideoIncluded = true;
        }

        if (!isVideoIncluded) {
          formikRef?.current?.setFieldValue('attachments', [
            ...formikRef.current.values.attachments,
            ...values,
          ]);
        }
      },
      accept: isEdit ? ['image/*'] : ['image/*', 'video/*'],
    });

  return (
    <Formik
      innerRef={formikRef}
      onSubmit={onSubmit}
      initialValues={{
        ...defaultValues,
        ...initialValues,
      }}
    >
      {({ setFieldValue, values, isSubmitting }) => {
        const isEmpty =
          !values.content && values?.attachments?.length === 0 && !values.gif;

        return (
          <Form
            className={classNames('cursor-auto relative', {
              'after:z-1 after:absolute after:top-0 after:left-0 after:bg-green/50 after:rounded-xl after:w-full after:h-full after:flex after:items-center after:justify-center':
                isDragAccept,
              'after:z-1 after:absolute after:top-0 after:left-0 after:bg-red/50 after:rounded-xl after:w-full after:h-full after:flex after:items-center after:justify-center':
                isDragReject,
            })}
            {...getRootProps()}
          >
            <div className="text-[16px] lg:text-[20px] leading-7">
              <Wysiwyg
                placeholder={getPostPlaceholder(values.type, isEdit)}
                id={id}
                onInit={(el: any) => setEditor(el)}
                value={values.content}
                initialValue={initialValues?.content}
                onChange={(value) => setFieldValue('content', value)}
                onPasteFiles={(files) => {
                  if (values.attachments) {
                    setFieldValue('attachments', [
                      ...values.attachments,
                      ...files,
                    ]);
                  }
                }}
                onChangeText={(value) => {
                  setFieldValue('contentText', value);
                }}
              />
            </div>
            {values.type === 'poll' && !isEdit && (
              <div className="mt-[24px]">
                <EditorPoll
                  onExpireChange={(value) =>
                    setFieldValue('poll.expireAt', value)
                  }
                  onPollChange={(value) => {
                    setFieldValue('poll.options', value);
                  }}
                  expireAt={values.poll?.expireAt}
                  options={values.poll?.options}
                  onRemove={() => {
                    setFieldValue('type', 'post');
                  }}
                />
              </div>
            )}
            <div className="flex justify-center flex-col">
              <PreviewGif />
              <PreviewURL />
              <PreviewMedia />
              {(values.type === 'post' || values.type === 'poll') && (
                <PrivacyPicker pickerId={id} />
              )}
            </div>
            <div className="flex justify-between items-center border-t border-dark/10 dark:border-white/10 pt-[16px] mt-[16px]">
              <div className="inline-flex items-center justify-center space-x-8">
                <ButtonIcon
                  icon={<IconEmoji />}
                  onClick={() => {
                    editor?.editorManager?.execCommand?.('mceEmoticons');
                  }}
                />
                <ButtonIcon onClick={open} icon={<UploadIcon />} />
                {/* <ButtonIcon
                  onClick={handleVideoModalOpen}
                  icon={<VideoIcon />}
                /> */}

                {values.type === 'post' && !isEdit && (
                  <ButtonIcon
                    onClick={() => {
                      setFieldValue('type', 'poll');
                    }}
                    icon={<IconPoll />}
                  />
                )}
              </div>
              <div className="flex items-center divide-x divide-dark/10 dark:divide-white/10">
                <div className="pr-[8px]">
                  <CharacterCounter value={values.contentText} />
                </div>
                <div className="pl-[8px]">
                  <Button
                    isAuto
                    isDisabled={isEmpty}
                    isLoading={isSubmitting}
                    isUppercase
                    type="submit"
                  >
                    {isEdit ? 'Save' : values.type}
                  </Button>
                </div>
              </div>
            </div>
            <input {...getInputProps()} />
            <PostModalVideo
              isModalOpen={isVideoModalOpen}
              onClose={handleVideoModalClose}
              preUploadedVideo={uploadedVideo}
              setPreUploadedVideo={setUploadedVideo}
            />
          </Form>
        );
      }}
    </Formik>
  );
};

export const FormEditorQuery = ({
  onSuccess,
  isEdit,
  className,
  initialValues,
  id,
}: {
  initialValues?: EditorFormTypes;
  onSuccess?: () => void;
  isEdit?: boolean;
  className?: string;
  id: string;
}) => {
  const { createPost, editPost } = usePostActions();
  const { push } = useRouter();

  return (
    <FormEditor
      id={id}
      isEdit={isEdit}
      onSubmit={(values, formik) => {
        const updatedValues = values;

        if (values.type === 'poll') {
          if (typeof updatedValues.poll.expireAt === 'object') {
            updatedValues.poll.expireAt = formatISO(
              add(new Date(), updatedValues.poll.expireAt)
            );
          }

          updatedValues.poll.options = updatedValues.poll.options.filter(
            (item: any) => item !== ''
          );
        } else {
          updatedValues.poll = null;
        }

        if (isEdit) {
          return editPost.mutateAsync(updatedValues).then((data) => {
            if (onSuccess) {
              onSuccess();
            }

            return data;
          });
        }

        return createPost.mutateAsync(updatedValues).then((data) => {
          formik.resetForm();
          if (onSuccess) {
            onSuccess();
            push(paths.home, undefined, { scroll: false });
          }

          return data;
        });
      }}
      className={className}
      initialValues={initialValues}
    />
  );
};

export default FormEditorQuery;
