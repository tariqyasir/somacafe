import React, { useState } from 'react';

import clsx from 'classnames';
import { Formik, Form } from 'formik';

import IconEmoji from '@/assets/icons/emojipicker.svg';
import IconSendMsg from '@/assets/icons/send-msg.svg';
import { Button } from '@/components/atoms/buttons/Button';
import { ButtonIcon } from '@/components/atoms/buttons/ButtonIcon';
import { Wysiwyg } from '@/components/molecules/editor/Wysiwyg';

export interface ILiveChatForm {
  className?: string;
  content?: string;
  isBlocked?: boolean;
  userList: any[];
  hashTagList: any[];
  onSubmit: (message: string | undefined) => void;
}
export const LiveChatForm: React.FC<ILiveChatForm> = ({
  className,
  content,
  isBlocked,
  userList,
  hashTagList,
  onSubmit,
}) => {
  const [editor, setEditor] = useState<any>(null);

  const [filteredUser, setFilteredUser] = useState<any[]>([]);
  const [filteredHashTag, setFilteredHashTag] = useState<any[]>([]);

  const filterUser = (keyword: string) => {
    if (userList) {
      const users = userList.filter((user) => {
        return user.username?.indexOf(keyword) !== -1;
      });
      setFilteredUser(users);
    }
  };

  const filterHashTag = (keyword: string) => {
    if (hashTagList) {
      const hashTags = hashTagList?.filter((hashTag) => {
        return hashTag?.hash?.indexOf(keyword) !== -1;
      });
      setFilteredHashTag(hashTags.slice(0, 5));
    }
  };

  const replaceUser = (
    originContent: any,
    username: string,
    setFieldValue: (field: string, value: any, shouldValidate?: boolean) => void
  ) => {
    const splitWord = originContent?.split('@');
    if (splitWord.length > 0) {
      splitWord[splitWord.length - 1] = `${username}&nbsp;</p>`;
    }
    const newContent = splitWord.join('@');
    setFieldValue('content', newContent);
    setFilteredUser([]);
  };

  const replaceHashTag = (
    originContent: any,
    hashTag: string,
    setFieldValue: (field: string, value: any, shouldValidate?: boolean) => void
  ) => {
    const splitWord = originContent.split('#');
    if (splitWord.length > 0) {
      splitWord[splitWord.length - 1] = `${hashTag}&nbsp;</p>`;
    }
    const newContent = splitWord.join('#');
    setFieldValue('content', newContent);
    setFilteredUser([]);
  };

  return (
    <Formik
      onSubmit={async (values, formik) => {
        await onSubmit(values.content);
        formik.resetForm();
      }}
      initialValues={{
        content,
      }}
    >
      {({ values, setFieldValue }) => (
        <>
          {filteredUser.length > 0 && (
            <div className="bg-[#000000]/75 rounded-t-lg p-2">
              {filteredUser.map((user, index) => (
                <div
                  key={index}
                  className="flex items-center gap-8 cursor-pointer text-white hover:bg-gray-400/50 p-2"
                  onClick={() =>
                    replaceUser(values.content, user.username, setFieldValue)
                  }
                >
                  <img
                    className={clsx(
                      'h-[24px] w-[24px] min-w-[24px] object-cover rounded-full'
                    )}
                    title={user.username}
                    src={user.ava_src || '/assets/images/profile.jpg'}
                    alt={user.username}
                  />
                  <div>{`@${user.username}`}</div>
                </div>
              ))}
            </div>
          )}
          {filteredHashTag.length > 0 && (
            <div className="bg-[#000000]/75 rounded-t-lg p-2">
              {filteredHashTag.map((hashTag, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center gap-8 cursor-pointer text-white hover:bg-gray-400/50 p-2"
                  onClick={() =>
                    replaceHashTag(values.content, hashTag.hash, setFieldValue)
                  }
                >
                  <div>{`#${hashTag.hash}`}</div>
                  <div>{`${hashTag.totalPosts} used`}</div>
                </div>
              ))}
            </div>
          )}
          <Form className={clsx(className)}>
            <div className="flex items-end gap-1 text-dark bg-white rounded-lg px-8 py-4">
              <div className="w-full max-h-[200px] overflow-auto bg-transparent min-h-[36px] px-[8px] py-[6px] text-[14px] ">
                <Wysiwyg
                  placeholder="Say something"
                  id="message editor"
                  onInit={(el: any) => setEditor(el)}
                  value={values.content}
                  initialValue={content}
                  disabled={isBlocked}
                  onChangeText={(value) => {
                    const lastWord = value.split(' ').pop();
                    if (lastWord && lastWord[0] === '@') {
                      filterUser(lastWord?.slice(1));
                      setFilteredHashTag([]);
                    } else if (lastWord && lastWord[0] === '#') {
                      filterHashTag(lastWord?.slice(1));
                      setFilteredUser([]);
                    } else {
                      setFilteredUser([]);
                      setFilteredHashTag([]);
                    }
                  }}
                  onChange={(value) => {
                    setFieldValue('content', value);
                  }}
                />
              </div>
              <ButtonIcon
                icon={<IconEmoji />}
                onClick={() => {
                  editor?.editorManager?.execCommand?.('mceEmoticons');
                }}
              />

              <Button
                isAuto
                isUppercase
                size="sm"
                type="submit"
                className="bg-transparent hover:!bg-transparent !p-0"
              >
                <IconSendMsg className="w-5" />
              </Button>
            </div>
          </Form>
        </>
      )}
    </Formik>
  );
};
