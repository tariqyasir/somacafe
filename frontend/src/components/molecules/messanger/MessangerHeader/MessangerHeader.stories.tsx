import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { MessangerHeader } from '.';

export default {
  title: 'Molecules/Messanger/MessangerHeader',
  component: MessangerHeader,
} as ComponentMeta<typeof MessangerHeader>;

const Template: ComponentStory<typeof MessangerHeader> = (args) => (
  <MessangerHeader {...args} />
);

export const Basic = Template.bind({});

Basic.args = {
  title: 'Avery Maple',
  subtitle: 'Avalon',
};
