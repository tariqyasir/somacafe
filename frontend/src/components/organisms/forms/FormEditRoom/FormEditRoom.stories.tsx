import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { FormEditRoom } from '.';

export default {
  title: 'Organisms/Forms/FormEditRoom',
  component: FormEditRoom,
} as ComponentMeta<typeof FormEditRoom>;

const Template: ComponentStory<typeof FormEditRoom> = (args) => (
  <FormEditRoom {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
