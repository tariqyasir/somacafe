import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { StudioViewSwitch } from '.';

export default {
  title: 'Molecules/Streaming/StudioViewSwitch',
  component: StudioViewSwitch,
} as ComponentMeta<typeof StudioViewSwitch>;

const Template: ComponentStory<typeof StudioViewSwitch> = (args) => (
  <StudioViewSwitch {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
