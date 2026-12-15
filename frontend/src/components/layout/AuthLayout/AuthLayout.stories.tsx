import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { AuthLayout } from './AuthLayout';

export default {
  title: 'Layout/AuthLayout',
  component: AuthLayout,
} as ComponentMeta<typeof AuthLayout>;

const Template: ComponentStory<typeof AuthLayout> = (args) => (
  <AuthLayout {...args} />
);

export const Basic = Template.bind({});

Basic.args = {
  children: 'Children here',
};
