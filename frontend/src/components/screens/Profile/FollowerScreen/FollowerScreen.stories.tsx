import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { FollowerScreen } from '.';

export default {
  title: 'Screens/Profile/FollowerScreen',
  component: FollowerScreen,
} as ComponentMeta<typeof FollowerScreen>;

const Template: ComponentStory<typeof FollowerScreen> = (args) => (
  <FollowerScreen {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
