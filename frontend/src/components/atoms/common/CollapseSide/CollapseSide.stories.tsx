import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { CollapseSide } from '.';

export default {
  title: 'Atoms/Common/CollapseSide',
  component: CollapseSide,
} as ComponentMeta<typeof CollapseSide>;

const Template: ComponentStory<typeof CollapseSide> = (args) => (
  <CollapseSide {...args} />
);

export const Basic = Template.bind({});

Basic.args = {
  children: 'CollapseSide',
};
