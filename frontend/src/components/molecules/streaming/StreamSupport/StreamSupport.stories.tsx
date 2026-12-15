import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { StreamSupport } from '.';

export default {
  title: 'Molecules/Streaming/StreamSupport',
  component: StreamSupport,
} as ComponentMeta<typeof StreamSupport>;

const Template: ComponentStory<typeof StreamSupport> = (args) => (
  <StreamSupport {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
