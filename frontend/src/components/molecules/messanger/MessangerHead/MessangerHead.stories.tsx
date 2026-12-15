import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { MessangerHead } from '.';

export default {
  title: 'Molecules/Messanger/MessangerHead',
  component: MessangerHead,
} as ComponentMeta<typeof MessangerHead>;

const Template: ComponentStory<typeof MessangerHead> = (args) => (
  <MessangerHead {...args} />
);

export const Basic = Template.bind({});

Basic.args = {
  children: 'MessangerHead',
};
