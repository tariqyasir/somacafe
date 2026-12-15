import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { StreamingMultistream } from '.';

export default {
  title: 'Molecules/Streaming/StreamingHomeBackground',
  component: StreamingMultistream,
} as ComponentMeta<typeof StreamingMultistream>;

const Template: ComponentStory<typeof StreamingMultistream> = (args) => (
  <StreamingMultistream {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
