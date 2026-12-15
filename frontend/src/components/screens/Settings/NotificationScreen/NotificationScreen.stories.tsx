import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { NotificationScreen } from '.';

export default {
  title: 'Screens/Settings/NotificationScreen',
  component: NotificationScreen,
} as ComponentMeta<typeof NotificationScreen>;

const Template: ComponentStory<typeof NotificationScreen> = () => (
  <NotificationScreen />
);

export const Basic = Template.bind({});

Basic.args = {};
