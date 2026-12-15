import { ReactNode } from 'react';

import { Meta } from '@/components/layout/Meta';
import { SettingsLayout } from '@/components/layout/SettingsLayout';

import { EmojiFormUpload } from './ui/EmojiFormUpload';
import { EmojiList } from './ui/EmojiList';

export type EmojiScreenProps = {
  className?: string;
  children?: string | ReactNode;
};

export const EmojiScreen = () => {
  return (
    <SettingsLayout
      title="Soma Emoji"
      meta={<Meta title="Report a Bug" description="Report a Bug" />}
      active="emoji"
    >
      <div className="space-y-[24px]">
        <div>
          Your custom emoji will be available to everyone in your timeline or
          messages. You&apos;ll find it in the custom tab of the emoji picker
        </div>
        <EmojiFormUpload />
        <EmojiList />
      </div>
    </SettingsLayout>
  );
};
