import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { MobileBottomNavigation } from '.';

export default {
  title: 'Molecules/Navigation/MobileBottomNavigation',
  component: MobileBottomNavigation,
} as ComponentMeta<typeof MobileBottomNavigation>;

const Template: ComponentStory<typeof MobileBottomNavigation> = (args) => (
  <MobileBottomNavigation {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
