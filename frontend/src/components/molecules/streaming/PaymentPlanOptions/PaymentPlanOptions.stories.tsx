import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { PaymentPlanOptions } from '.';

export default {
  title: 'Molecules/Streaming/PaymentPlanOptions',
  component: PaymentPlanOptions,
} as ComponentMeta<typeof PaymentPlanOptions>;

const Template: ComponentStory<typeof PaymentPlanOptions> = (args) => (
  <PaymentPlanOptions {...args} />
);

export const Basic = Template.bind({});

Basic.args = {
  children: 'PaymentPlanOptions',
};
