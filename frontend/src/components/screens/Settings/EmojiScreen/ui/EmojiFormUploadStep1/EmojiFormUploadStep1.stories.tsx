import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { EmojiFormUploadStep1 } from '.';

export default {
  title: 'Screens/Settings/EmojiScreen/Ui/EmojiFormUploadStep1',
  component: EmojiFormUploadStep1,
} as ComponentMeta<typeof EmojiFormUploadStep1>;

const Template: ComponentStory<typeof EmojiFormUploadStep1> = (args) => (
  <EmojiFormUploadStep1 {...args} />
);

export const Basic = Template.bind({});

Basic.args = {
  children: 'EmojiFormUploadStep1',
};
