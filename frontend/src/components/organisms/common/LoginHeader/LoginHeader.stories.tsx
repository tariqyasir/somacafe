import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { LoginHeader } from '.';

export default {
  title: 'Organisms/Common/LoginHeader',
  component: LoginHeader,
} as ComponentMeta<typeof LoginHeader>;

const Template: ComponentStory<typeof LoginHeader> = (args) => (
  <LoginHeader {...args} />
);

export const Basic = Template.bind({});

Basic.args = {
  children: 'LoginHeader',
};
