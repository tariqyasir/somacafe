import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { FormContactUs } from '.';

export default {
  title: 'Organisms/Forms/FormContactUs',
  component: FormContactUs,
} as ComponentMeta<typeof FormContactUs>;

const Template: ComponentStory<typeof FormContactUs> = (args) => (
  <FormContactUs {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
