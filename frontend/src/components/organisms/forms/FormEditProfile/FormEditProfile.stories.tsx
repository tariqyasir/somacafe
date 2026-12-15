import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { FormEditProfile } from '.';

export default {
  title: 'Organisms/Forms/FormEditProfile',
  component: FormEditProfile,
} as ComponentMeta<typeof FormEditProfile>;

const Template: ComponentStory<typeof FormEditProfile> = (args) => (
  <FormEditProfile {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
