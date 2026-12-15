import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { StreamingBillingNavigation } from '.';

export default {
  title: 'Molecules/Navigation/StreamingBillingNavigation',
  component: StreamingBillingNavigation,
} as ComponentMeta<typeof StreamingBillingNavigation>;

const Template: ComponentStory<typeof StreamingBillingNavigation> = (args) => (
  <StreamingBillingNavigation {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
