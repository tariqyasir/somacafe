import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { EmojiFormUpload } from '.';

export default {
  title: 'Screens/Settings/EmojiScreen/Ui/EmojiFormUpload',
  component: EmojiFormUpload,
} as ComponentMeta<typeof EmojiFormUpload>;

const Template: ComponentStory<typeof EmojiFormUpload> = (args) => (
  <EmojiFormUpload {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
