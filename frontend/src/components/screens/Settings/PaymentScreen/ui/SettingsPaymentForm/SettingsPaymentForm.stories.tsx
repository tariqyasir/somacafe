import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { SettingsPaymentForm } from '.';

export default {
  title: 'Screens/Settings/PaymentScreen/ui/SettingsPaymentForm',
  component: SettingsPaymentForm,
} as ComponentMeta<typeof SettingsPaymentForm>;

const Template: ComponentStory<typeof SettingsPaymentForm> = (args) => (
  <SettingsPaymentForm {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
