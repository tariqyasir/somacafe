import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { ForgotCodeScreen } from '.';

export default {
  title: 'Screens/ForgotCodeScreen',
  component: ForgotCodeScreen,
} as ComponentMeta<typeof ForgotCodeScreen>;

const Template: ComponentStory<typeof ForgotCodeScreen> = (args) => (
  <ForgotCodeScreen {...args} />
);

export const Basic = Template.bind({});

Basic.args = {
  children: 'ForgotCodeScreen',
};
