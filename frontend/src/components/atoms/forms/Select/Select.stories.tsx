import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { Select } from '.';

export default {
  title: 'Atoms/Forms/Select',
  component: Select,
} as ComponentMeta<typeof Select>;

const Template: ComponentStory<typeof Select> = (args) => <Select {...args} />;

export const Basic = Template.bind({});

Basic.args = {
  id: 'select',
  options: [
    { label: 'Yes', value: 'yes' },
    { label: 'No', value: 'no' },
  ],
  value: 'no',
  name: 'days',
};
