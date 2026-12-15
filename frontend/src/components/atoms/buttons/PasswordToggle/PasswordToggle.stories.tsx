import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { PasswordToggle } from './PasswordToggle';

export default {
  title: 'Atoms/Buttons/PasswordToggle',
  component: PasswordToggle,
} as ComponentMeta<typeof PasswordToggle>;

const Template: ComponentStory<typeof PasswordToggle> = (args) => (
  <PasswordToggle {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};

export const isActive = Template.bind({});

isActive.args = {
  isActive: true,
};
