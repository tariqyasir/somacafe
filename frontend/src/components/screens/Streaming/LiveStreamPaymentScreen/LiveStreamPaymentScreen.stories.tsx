import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { LiveStreamPaymentScreen } from '.';

export default {
  title: 'Screens/Streaming/LiveStreamPaymentScreen',
  component: LiveStreamPaymentScreen,
} as ComponentMeta<typeof LiveStreamPaymentScreen>;

const Template: ComponentStory<typeof LiveStreamPaymentScreen> = () => (
  <LiveStreamPaymentScreen />
);

export const Basic = Template.bind({});

Basic.args = {};
