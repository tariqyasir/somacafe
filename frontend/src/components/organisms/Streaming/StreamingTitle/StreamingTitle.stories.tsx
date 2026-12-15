import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { StreamingTitle } from '.';

export default {
  title: 'Organisms/Studio/StreamingTitle',
  component: StreamingTitle,
} as ComponentMeta<typeof StreamingTitle>;

const Template: ComponentStory<typeof StreamingTitle> = (args) => (
  <StreamingTitle {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
