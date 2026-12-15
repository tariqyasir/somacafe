import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { OBSStreaming } from '.';

export default {
  title: 'Molecules/multistreaming/OBSStreaming',
  component: OBSStreaming,
} as ComponentMeta<typeof OBSStreaming>;

const Template: ComponentStory<typeof OBSStreaming> = (args) => (
  <OBSStreaming {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
