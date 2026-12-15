import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { AuthLogo } from './AuthLogo';

export default {
  title: 'Molecules/Navigation/AuthLogo',
  component: AuthLogo,
} as ComponentMeta<typeof AuthLogo>;

const Template: ComponentStory<typeof AuthLogo> = (args) => (
  <AuthLogo {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
