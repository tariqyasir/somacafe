import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { EmojiList } from '.';

export default {
  title: 'Screens/Settings/EmojiScreen/Ui/EmojiList',
  component: EmojiList,
} as ComponentMeta<typeof EmojiList>;

const Template: ComponentStory<typeof EmojiList> = (args) => (
  <EmojiList {...args} />
);

export const Basic = Template.bind({});

Basic.args = {
  children: 'EmojiList',
};
