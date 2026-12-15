import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { LikesScreen } from '.';

export default {
  title: 'Screens/Profile/LikesScreen',
  component: LikesScreen,
} as ComponentMeta<typeof LikesScreen>;

const Template: ComponentStory<typeof LikesScreen> = (args) => (
  <LikesScreen {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
