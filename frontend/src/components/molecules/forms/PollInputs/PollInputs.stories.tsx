import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { PollInputs } from '.';

export default {
  title: 'Molecules/Forms/PollInputs',
  component: PollInputs,
} as ComponentMeta<typeof PollInputs>;

const Template: ComponentStory<typeof PollInputs> = (args) => (
  <PollInputs {...args} />
);

export const Basic = Template.bind({});

Basic.args = {
  value: ['', ''],
};
