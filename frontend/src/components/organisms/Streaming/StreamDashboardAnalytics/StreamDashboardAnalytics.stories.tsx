import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { StreamDashboardAnalytics } from '.';

export default {
  title: 'Organisms/Streaming/StreamDashboardAnalytics',
  component: StreamDashboardAnalytics,
} as ComponentMeta<typeof StreamDashboardAnalytics>;

const Template: ComponentStory<typeof StreamDashboardAnalytics> = (args) => (
  <StreamDashboardAnalytics {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
