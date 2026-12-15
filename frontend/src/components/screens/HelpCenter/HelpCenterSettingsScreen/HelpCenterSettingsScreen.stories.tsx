import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { HelpCenterSettingsScreen } from '.';

export default {
  title: 'Screens/HelpCenter/HelpCenterSettingsScreen',
  component: HelpCenterSettingsScreen,
} as ComponentMeta<typeof HelpCenterSettingsScreen>;

const Template: ComponentStory<typeof HelpCenterSettingsScreen> = (args) => (
  <HelpCenterSettingsScreen {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
