import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { PaymentMethod } from '.';

export default {
  title: 'Molecules/Streaming/PaymentMethod',
  component: PaymentMethod,
} as ComponentMeta<typeof PaymentMethod>;

const Template: ComponentStory<typeof PaymentMethod> = (args) => (
  <PaymentMethod {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
