import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { ForgotScreen } from '.';

export default {
  title: 'Screens/ForgotScreen',
  component: ForgotScreen,
} as ComponentMeta<typeof ForgotScreen>;

const Template: ComponentStory<typeof ForgotScreen> = (args) => (
  <ForgotScreen {...args} />
);

export const Basic = Template.bind({});

Basic.args = {
  children: 'ForgotScreen',
};
