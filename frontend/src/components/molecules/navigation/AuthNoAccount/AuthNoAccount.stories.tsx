import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { AuthNoAccount } from '.';

export default {
  title: 'Molecules/Navigation/AuthNoAccount',
  component: AuthNoAccount,
} as ComponentMeta<typeof AuthNoAccount>;

const Template: ComponentStory<typeof AuthNoAccount> = (args) => (
  <AuthNoAccount {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
