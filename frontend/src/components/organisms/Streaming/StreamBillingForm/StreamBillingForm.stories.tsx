import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { StreamBillingForm } from './StreamBillingForm';

export default {
  title: 'Organisms/Streaming/StreamBillingForm',
  component: StreamBillingForm,
} as ComponentMeta<typeof StreamBillingForm>;

const Template: ComponentStory<typeof StreamBillingForm> = (args) => (
  <StreamBillingForm {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
