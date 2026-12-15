import { ReactNode } from 'react';

import { Editor } from '@tinymce/tinymce-react';

import { useEmoji } from '@/query/useEmoji';
import api from '@/service/api';
import config from '@/utils/constants/config.constants';
import paths from '@/utils/constants/paths.constants';

export type WysiwygProps = {
  className?: string;
  children?: string | ReactNode;
  value?: string;
  onInit?: (editor: any) => void;
  onChange?: (value: string) => void;
  onPasteFiles?: (files: File[]) => void;
  onChangeText?: (text: string) => void;
  initialValue?: string;
  disabled?: boolean;
  limit?: number;
  id?: string;
  placeholder?: string;
};

type MentionUser = { username: string; displayName: string };

const fetchMentionUsers = (term: string): Promise<MentionUser[]> =>
  api
    .get(`/search/v2/people?q=${encodeURIComponent(term)}&pg=1&limit=5`)
    .then((response) => response.data.people || [])
    .catch(() => []);

// @-mentions with the open-source autocompleter. Inserts the same markup as
// before: <a class="mention" href="/u/<username>">@<username></a>
const registerMentions = (editor: any) => {
  editor.ui.registry.addAutocompleter('mentions', {
    trigger: '@',
    minChars: 1,
    columns: 1,
    fetch: (pattern: string) =>
      fetchMentionUsers(pattern).then((people) =>
        people.map((item) => ({
          type: 'autocompleteitem',
          value: item.username,
          text: `${item.displayName} @${item.username}`,
        }))
      ),
    onAction: (autocompleteApi: any, rng: Range, username: string) => {
      editor.selection.setRng(rng);
      const name = editor.dom.encode(username);
      editor.insertContent(
        `<a class="mention" href="${paths.user(name)}">@${name}</a>&nbsp;`
      );
      autocompleteApi.hide();
    },
  });
};

export const Wysiwyg = ({
  onChange,
  onChangeText,
  id = 'editor',
  value,
  initialValue,
  disabled,
  onPasteFiles,
  limit,
  placeholder,
  onInit,
}: WysiwygProps) => {
  const sizeLimit = limit ?? config.maxPostCharacters;
  const { data: emojiData } = useEmoji();

  const handleInit = (_: any, editor: any) => {
    if (onChangeText) onChangeText(editor.getContent({ format: 'text' }));
    if (onInit) onInit(editor);
  };

  const handleUpdate = (val: any, editor: any) => {
    const text = editor.getContent({ format: 'text' });

    if (text.length <= sizeLimit) {
      if (onChange) onChange(val);
      if (onChangeText) onChangeText(text);
      if (onInit) onInit(editor);
    }
  };

  const handleBeforeAddUndo = (evt: any, editor: any) => {
    const { length } = editor.getContent({ format: 'text' });
    // note that this is the opposite test as in handleUpdate
    // because we are determining when to deny adding an undo level
    if (length > sizeLimit) {
      evt.preventDefault();
    }
  };

  return (
    <Editor
      onInit={handleInit}
      onEditorChange={handleUpdate}
      onBeforeAddUndo={handleBeforeAddUndo}
      onPaste={(event: any) => {
        if (event.clipboardData.files.length !== 0) {
          event.preventDefault();
          if (onPasteFiles) onPasteFiles(event.clipboardData.files);
        }
      }}
      onDrop={(event: any) => {
        event.preventDefault();
      }}
      id={id}
      tinymceScriptSrc="/tinymce/tinymce.min.js"
      inline
      disabled={disabled}
      initialValue={initialValue}
      value={value}
      init={{
        menubar: false,
        placeholder,
        statusbar: false,
        skin: false,
        promotion: false,
        branding: false,
        setup: registerMentions,
        plugins: ['emoticons', 'autolink'],
        toolbar: false,
        text_patterns: [],
        emoticons_database: 'emojiimages',
        emoticons_database_url: '/emojiimages.js',
        // Emoji srcs are already absolute: /emoji/*.svg and API uploads
        emoticons_images_url: '',
        emoticons_append: emojiData,
        relative_urls: false,
        remove_script_host: false,
      }}
    />
  );
};
