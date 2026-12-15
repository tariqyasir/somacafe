import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { LoginScreen } from './LoginScreen';

export default {
  title: 'Screens/LoginScreen',
  component: LoginScreen,
} as ComponentMeta<typeof LoginScreen>;

const Template: ComponentStory<typeof LoginScreen> = (args) => (
  <LoginScreen {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
