import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { NotificationsScreen } from '.';

export default {
  title: 'Screens/NotificationsScreen',
  component: NotificationsScreen,
} as ComponentMeta<typeof NotificationsScreen>;

const Template: ComponentStory<typeof NotificationsScreen> = (args) => (
  <NotificationsScreen {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
