import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { FollowingScreen } from '.';

export default {
  title: 'Screens/Profile/FollowingScreen',
  component: FollowingScreen,
} as ComponentMeta<typeof FollowingScreen>;

const Template: ComponentStory<typeof FollowingScreen> = (args) => (
  <FollowingScreen {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
