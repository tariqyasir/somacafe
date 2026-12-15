import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { FormReset } from '.';

export default {
  title: 'Organisms/Forms/FormReset',
  component: FormReset,
} as ComponentMeta<typeof FormReset>;

const Template: ComponentStory<typeof FormReset> = (args) => (
  <FormReset {...args} />
);

export const Basic = Template.bind({});

Basic.args = {
  children: 'FormReset',
};
