import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { LiveStreamStartStreamingScreen } from '.';

export default {
  title: 'Screens/Streaming/LiveStreamStartStreamingScreen',
  component: LiveStreamStartStreamingScreen,
} as ComponentMeta<typeof LiveStreamStartStreamingScreen>;

const Template: ComponentStory<typeof LiveStreamStartStreamingScreen> = () => (
  <LiveStreamStartStreamingScreen />
);

export const Basic = Template.bind({});

Basic.args = {};
