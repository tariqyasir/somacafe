import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { PaymentPlanOptionsForm } from './PaymentPlanOptionsForm';

export default {
  title: 'Organisms/Streaming/PaymentPlanOptionsForm',
  component: PaymentPlanOptionsForm,
} as ComponentMeta<typeof PaymentPlanOptionsForm>;

const Template: ComponentStory<typeof PaymentPlanOptionsForm> = (args) => (
  <PaymentPlanOptionsForm {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
