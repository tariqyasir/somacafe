import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { PricingScreen } from '.';

export default {
  title: 'Screens/PricingScreen',
  component: PricingScreen,
} as ComponentMeta<typeof PricingScreen>;

const Template: ComponentStory<typeof PricingScreen> = (args) => (
  <PricingScreen {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
