import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { LiveStreamBillingScreen } from '.';

export default {
  title: 'Screens/Streaming/LiveStreamBillingScreen',
  component: LiveStreamBillingScreen,
} as ComponentMeta<typeof LiveStreamBillingScreen>;

const Template: ComponentStory<typeof LiveStreamBillingScreen> = () => (
  <LiveStreamBillingScreen />
);

export const Basic = Template.bind({});

Basic.args = {};
