import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { FormRegister } from './FormRegister';

export default {
  title: 'Organisms/Forms/FormRegister',
  component: FormRegister,
} as ComponentMeta<typeof FormRegister>;

const Template: ComponentStory<typeof FormRegister> = (args) => (
  <FormRegister {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
