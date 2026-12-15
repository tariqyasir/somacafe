import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { AddNewCardForm } from '.';

export default {
  title: 'Molecules/Forms/AddNewCardForm',
  component: AddNewCardForm,
} as ComponentMeta<typeof AddNewCardForm>;

const Template: ComponentStory<typeof AddNewCardForm> = (args) => (
  <AddNewCardForm {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
