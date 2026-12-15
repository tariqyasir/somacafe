import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { StreamingStudioLayout } from '.';

export default {
  title: 'Layout/StreamingStudioLayout',
  component: StreamingStudioLayout,
} as ComponentMeta<typeof StreamingStudioLayout>;

const Template: ComponentStory<typeof StreamingStudioLayout> = (args) => (
  <StreamingStudioLayout {...args} />
);

export const Basic = Template.bind({});

Basic.args = {
  children: 'StreamingStudioLayout',
};
