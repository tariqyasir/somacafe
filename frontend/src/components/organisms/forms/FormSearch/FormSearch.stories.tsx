import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { FormSearch } from '.';

export default {
  title: 'Organisms/Forms/FormSearch',
  component: FormSearch,
} as ComponentMeta<typeof FormSearch>;

const Template: ComponentStory<typeof FormSearch> = (args) => (
  <FormSearch {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
