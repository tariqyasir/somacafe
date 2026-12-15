import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { PollLength } from '.';

export default {
  title: 'Molecules/Forms/PollLength',
  component: PollLength,
} as ComponentMeta<typeof PollLength>;

const Template: ComponentStory<typeof PollLength> = (args) => (
  <PollLength {...args} />
);

export const Basic = Template.bind({});

Basic.args = {
  value: {
    days: 1,
    hours: 1,
    minutes: 2,
  },
};
