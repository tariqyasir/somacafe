import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { Spinner } from '.';

export default {
  title: 'Atoms/Common/Spinner',
  component: Spinner,
} as ComponentMeta<typeof Spinner>;

const Template: ComponentStory<typeof Spinner> = (args) => (
  <Spinner {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
