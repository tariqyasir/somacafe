import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { StreamPaymentsForm } from './StreamPaymentsForm';

export default {
  title: 'Organisms/Streaming/StreamPaymentsForm',
  component: StreamPaymentsForm,
} as ComponentMeta<typeof StreamPaymentsForm>;

const Template: ComponentStory<typeof StreamPaymentsForm> = (args) => (
  <StreamPaymentsForm {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
