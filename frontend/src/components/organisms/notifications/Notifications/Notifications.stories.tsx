import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { Notifications } from '.';

export default {
  title: 'Organisms/Notifications/Notifications',
  component: Notifications,
} as ComponentMeta<typeof Notifications>;

const Template: ComponentStory<typeof Notifications> = (args) => (
  <Notifications {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
