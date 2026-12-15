import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { AuthNavigation } from './AuthNavigation';

export default {
  title: 'Molecules/Navigation/AuthNavigation',
  component: AuthNavigation,
} as ComponentMeta<typeof AuthNavigation>;

const Template: ComponentStory<typeof AuthNavigation> = (args) => (
  <AuthNavigation {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
