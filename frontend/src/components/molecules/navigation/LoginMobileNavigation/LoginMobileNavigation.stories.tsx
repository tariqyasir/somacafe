import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { LoginMobileNavigation } from '.';

export default {
  title: 'Molecules/Navigation/LoginMobileNavigation',
  component: LoginMobileNavigation,
} as ComponentMeta<typeof LoginMobileNavigation>;

const Template: ComponentStory<typeof LoginMobileNavigation> = (args) => (
  <LoginMobileNavigation {...args} />
);

export const Basic = Template.bind({});

Basic.args = {
  children: 'LoginMobileNavigation',
};
