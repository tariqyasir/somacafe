import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { NotificationNavigation } from '.';

export default {
  title: 'Molecules/Navigation/NotificationNavigation',
  component: NotificationNavigation,
} as ComponentMeta<typeof NotificationNavigation>;

const Template: ComponentStory<typeof NotificationNavigation> = (args) => (
  <NotificationNavigation {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
