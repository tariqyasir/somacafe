import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { PaymentPlanHistory } from '.';

export default {
  title: 'Molecules/Streaming/PaymentPlanHistory',
  component: PaymentPlanHistory,
} as ComponentMeta<typeof PaymentPlanHistory>;

const Template: ComponentStory<typeof PaymentPlanHistory> = (args) => (
  <PaymentPlanHistory {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
