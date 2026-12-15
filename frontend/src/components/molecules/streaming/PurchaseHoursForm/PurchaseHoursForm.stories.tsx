import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { PurchaseHoursForm } from '.';

export default {
  title: 'Molecules/Streaming/PurchaseHoursForm',
  component: PurchaseHoursForm,
} as ComponentMeta<typeof PurchaseHoursForm>;

const Template: ComponentStory<typeof PurchaseHoursForm> = (args) => (
  <PurchaseHoursForm {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
