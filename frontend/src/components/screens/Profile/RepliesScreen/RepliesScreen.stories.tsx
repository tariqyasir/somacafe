import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { RepliesScreen } from '.';

export default {
  title: 'Screens/Profile/RepliesScreen',
  component: RepliesScreen,
} as ComponentMeta<typeof RepliesScreen>;

const Template: ComponentStory<typeof RepliesScreen> = (args) => (
  <RepliesScreen {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
