import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { MessangerSettingsScreen } from '.';

export default {
  title: 'Screens/Messanger/MessangerSettingsScreen',
  component: MessangerSettingsScreen,
} as ComponentMeta<typeof MessangerSettingsScreen>;

const Template: ComponentStory<typeof MessangerSettingsScreen> = () => (
  <MessangerSettingsScreen />
);

export const Basic = Template.bind({});

Basic.args = {};
