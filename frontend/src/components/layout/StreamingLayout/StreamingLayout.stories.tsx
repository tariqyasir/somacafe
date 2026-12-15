import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { StreamingLayout } from '.';

export default {
  title: 'Layout/StreamingLayout',
  component: StreamingLayout,
} as ComponentMeta<typeof StreamingLayout>;

const Template: ComponentStory<typeof StreamingLayout> = (args) => (
  <StreamingLayout {...args} />
);

export const Basic = Template.bind({});

Basic.args = {
  children: 'StreamingLayout',
};
