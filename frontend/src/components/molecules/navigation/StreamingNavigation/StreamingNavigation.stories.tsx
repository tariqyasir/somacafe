import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { StreamingNavigation } from '.';

export default {
  title: 'Molecules/Navigation/StreamingNavigation',
  component: StreamingNavigation,
} as ComponentMeta<typeof StreamingNavigation>;

const Template: ComponentStory<typeof StreamingNavigation> = (args) => (
  <StreamingNavigation {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
