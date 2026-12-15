import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { RegisterScreen } from './RegisterScreen';

export default {
  title: 'Screens/RegisterScreen',
  component: RegisterScreen,
} as ComponentMeta<typeof RegisterScreen>;

const Template: ComponentStory<typeof RegisterScreen> = (args) => (
  <RegisterScreen {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
