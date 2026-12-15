import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { Radiobox } from '.';

export default {
  title: 'Atoms/Forms/Radiobox',
  component: Radiobox,
} as ComponentMeta<typeof Radiobox>;

const Template: ComponentStory<typeof Radiobox> = (args) => (
  <Radiobox {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
