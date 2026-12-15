import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { StreamsScreen } from '.';

export default {
  title: 'Screens/Profile/StreamsScreen',
  component: StreamsScreen,
} as ComponentMeta<typeof StreamsScreen>;

const Template: ComponentStory<typeof StreamsScreen> = (args) => (
  <StreamsScreen {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
