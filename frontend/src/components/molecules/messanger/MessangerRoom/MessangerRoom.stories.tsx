import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { MessangerRoom } from '.';

export default {
  title: 'Molecules/Messanger/MessangerRoom',
  component: MessangerRoom,
} as ComponentMeta<typeof MessangerRoom>;

const Template: ComponentStory<typeof MessangerRoom> = (args) => (
  <MessangerRoom {...args} />
);

export const Basic = Template.bind({});

Basic.args = {
  title: 'Test room',
  subtitle: 'last message',
  updatedAt: 1644687249,
};
