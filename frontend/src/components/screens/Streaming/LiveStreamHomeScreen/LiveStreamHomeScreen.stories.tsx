import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { LiveStreamHomeScreen } from '.';

export default {
  title: 'Screens/Streaming/LiveStreamHomeScreen',
  component: LiveStreamHomeScreen,
} as ComponentMeta<typeof LiveStreamHomeScreen>;

const Template: ComponentStory<typeof LiveStreamHomeScreen> = () => (
  <LiveStreamHomeScreen />
);

export const Basic = Template.bind({});

Basic.args = {};
