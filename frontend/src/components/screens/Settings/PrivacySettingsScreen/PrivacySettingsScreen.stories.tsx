import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { PrivacySettingsScreen } from '.';

export default {
  title: 'Screens/Settings/PrivacySettingsScreen',
  component: PrivacySettingsScreen,
} as ComponentMeta<typeof PrivacySettingsScreen>;

const Template: ComponentStory<typeof PrivacySettingsScreen> = () => (
  <PrivacySettingsScreen />
);

export const Basic = Template.bind({});

Basic.args = {
  children: 'PrivacySettingsScreen',
};
