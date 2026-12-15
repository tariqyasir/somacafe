import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { promiseDelay } from '@/utils/helpers/promiseDelay.helpers';

import { FormLogin } from './FormLogin';

export default {
  title: 'Organisms/Forms/FormLogin',
  component: FormLogin,
} as ComponentMeta<typeof FormLogin>;

const Template: ComponentStory<typeof FormLogin> = (args) => (
  <FormLogin {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};

export const WithDelay = Template.bind({});

WithDelay.args = {
  onSubmit: () => promiseDelay(),
};
