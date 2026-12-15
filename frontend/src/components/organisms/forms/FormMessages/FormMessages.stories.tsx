import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { FormMessages } from '.';

export default {
  title: 'Organisms/Forms/FormMessages',
  component: FormMessages,
} as ComponentMeta<typeof FormMessages>;

const Template: ComponentStory<typeof FormMessages> = (args) => (
  <FormMessages {...args} />
);

export const Basic = Template.bind({});

Basic.args = {
  children: 'FormMessages',
};
