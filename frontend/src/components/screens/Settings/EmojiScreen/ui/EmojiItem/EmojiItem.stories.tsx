import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { EmojiItem } from '.';

export default {
  title: 'Screens/Settings/EmojiScreen/Ui/EmojiItem',
  component: EmojiItem,
} as ComponentMeta<typeof EmojiItem>;

const Template: ComponentStory<typeof EmojiItem> = (args) => (
  <EmojiItem {...args} />
);

export const Basic = Template.bind({});

Basic.args = {
  children: 'EmojiItem',
};
