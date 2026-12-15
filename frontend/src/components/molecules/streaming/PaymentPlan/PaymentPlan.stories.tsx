import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { PaymentPlan } from '.';

export default {
  title: 'Molecules/Streaming/PaymentPlan',
  component: PaymentPlan,
} as ComponentMeta<typeof PaymentPlan>;

const Template: ComponentStory<typeof PaymentPlan> = (args) => (
  <PaymentPlan {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
