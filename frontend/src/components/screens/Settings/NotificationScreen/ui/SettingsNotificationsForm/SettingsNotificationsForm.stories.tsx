import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { SettingsNotificationsForm } from '.';

export default {
  title: 'Screens/Settings/NotificationScreen/ui/SettingsNotificationsForm',
  component: SettingsNotificationsForm,
} as ComponentMeta<typeof SettingsNotificationsForm>;

const Template: ComponentStory<typeof SettingsNotificationsForm> = (args) => (
  <SettingsNotificationsForm {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
