import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { EmojiScreen } from '.';

export default {
  title: 'Screens/Settings/EmojiScreen',
  component: EmojiScreen,
} as ComponentMeta<typeof EmojiScreen>;

const Template: ComponentStory<typeof EmojiScreen> = () => <EmojiScreen />;

export const Basic = Template.bind({});

Basic.args = {
  children: 'EmojiScreen',
};
