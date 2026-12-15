import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { MessangerSearchChip } from '.';

export default {
  title: 'Molecules/Messanger/MessangerSearchChip',
  component: MessangerSearchChip,
} as ComponentMeta<typeof MessangerSearchChip>;

const Template: ComponentStory<typeof MessangerSearchChip> = (args) => (
  <MessangerSearchChip {...args} />
);

export const Basic = Template.bind({});

Basic.args = {
  name: 'Avery Maple',
};
