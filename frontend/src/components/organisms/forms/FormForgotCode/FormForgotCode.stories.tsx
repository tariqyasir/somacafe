import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { FormForgotCode } from '.';

export default {
  title: 'Organisms/Forms/FormForgotCode',
  component: FormForgotCode,
} as ComponentMeta<typeof FormForgotCode>;

const Template: ComponentStory<typeof FormForgotCode> = (args) => (
  <FormForgotCode {...args} />
);

export const Basic = Template.bind({});

Basic.args = {
  children: 'FormForgotCode',
};
