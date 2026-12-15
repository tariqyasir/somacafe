import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { StreamingHomeBackground } from '.';

export default {
  title: 'Molecules/Streaming/StreamingHomeBackground',
  component: StreamingHomeBackground,
} as ComponentMeta<typeof StreamingHomeBackground>;

const Template: ComponentStory<typeof StreamingHomeBackground> = (args) => (
  <StreamingHomeBackground {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
