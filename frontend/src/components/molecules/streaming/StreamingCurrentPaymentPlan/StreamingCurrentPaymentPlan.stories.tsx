import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { StreamingCurrentPaymentPlan } from '.';

export default {
  title: 'Molecules/Streaming/StreamingCurrentPaymentPlan',
  component: StreamingCurrentPaymentPlan,
} as ComponentMeta<typeof StreamingCurrentPaymentPlan>;

const Template: ComponentStory<typeof StreamingCurrentPaymentPlan> = (args) => (
  <StreamingCurrentPaymentPlan {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
