import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { StreamingScreen } from '.';

export default {
  title: 'Screens/Settings/StreamingScreen',
  component: StreamingScreen,
} as ComponentMeta<typeof StreamingScreen>;

const Template: ComponentStory<typeof StreamingScreen> = () => (
  <StreamingScreen />
);

export const Basic = Template.bind({});

Basic.args = {};
