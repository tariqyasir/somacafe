import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { Notification } from '.';

export default {
  title: 'Molecules/Notifications/Notification',
  component: Notification,
} as ComponentMeta<typeof Notification>;

const Template: ComponentStory<typeof Notification> = (args) => (
  <Notification {...args} />
);

export const Basic = Template.bind({});

Basic.args = {
  name: 'Avery Maple',
  url: '/',
  text: 'HELLO',
};
