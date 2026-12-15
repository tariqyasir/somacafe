import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { Collapse } from '.';

export default {
  title: 'Atoms/Common/Collapse',
  component: Collapse,
} as ComponentMeta<typeof Collapse>;

const Template: ComponentStory<typeof Collapse> = (args) => (
  <Collapse {...args} />
);

export const Basic = Template.bind({});

Basic.args = {
  children: 'Collapse',
};
