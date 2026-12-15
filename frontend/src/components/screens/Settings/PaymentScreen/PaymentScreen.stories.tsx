import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { PaymentScreen } from '.';

export default {
  title: 'Screens/Settings/PaymentScreen',
  component: PaymentScreen,
} as ComponentMeta<typeof PaymentScreen>;

const Template: ComponentStory<typeof PaymentScreen> = () => <PaymentScreen />;

export const Basic = Template.bind({});

Basic.args = {};
