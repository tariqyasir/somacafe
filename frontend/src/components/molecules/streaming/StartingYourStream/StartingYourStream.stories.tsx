import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { StartingYourStream } from '.';

export default {
  title: 'Molecules/Streaming/StartingYourStream',
  component: StartingYourStream,
} as ComponentMeta<typeof StartingYourStream>;

const Template: ComponentStory<typeof StartingYourStream> = (args) => (
  <StartingYourStream {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
