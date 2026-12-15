import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { MessangerRooms } from '.';

export default {
  title: 'Organisms/Messanger/MessangerRooms',
  component: MessangerRooms,
} as ComponentMeta<typeof MessangerRooms>;

const Template: ComponentStory<typeof MessangerRooms> = (args) => (
  <MessangerRooms {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
