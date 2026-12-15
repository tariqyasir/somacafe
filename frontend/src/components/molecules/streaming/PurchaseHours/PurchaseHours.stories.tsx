import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { PurchaseHours } from '.';

export default {
  title: 'Molecules/Streaming/PurchaseHours',
  component: PurchaseHours,
} as ComponentMeta<typeof PurchaseHours>;

const Template: ComponentStory<typeof PurchaseHours> = (args) => (
  <PurchaseHours {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
