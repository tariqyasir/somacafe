import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { FormForgot } from '.';

export default {
  title: 'Organisms/Forms/FormForgot',
  component: FormForgot,
} as ComponentMeta<typeof FormForgot>;

const Template: ComponentStory<typeof FormForgot> = (args) => (
  <FormForgot {...args} />
);

export const Basic = Template.bind({});

Basic.args = {
  children: 'FormForgot',
};
