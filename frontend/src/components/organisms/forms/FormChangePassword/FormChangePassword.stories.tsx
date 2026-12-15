import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { FormChangePassword } from '.';

export default {
  title: 'Organisms/Forms/FormChangePassword',
  component: FormChangePassword,
} as ComponentMeta<typeof FormChangePassword>;

const Template: ComponentStory<typeof FormChangePassword> = (args) => (
  <FormChangePassword {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
