import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { FormEditor } from '.';

export default {
  title: 'Organisms/Forms/FormEditor',
  component: FormEditor,
} as ComponentMeta<typeof FormEditor>;

const Template: ComponentStory<typeof FormEditor> = (args) => (
  <FormEditor {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
