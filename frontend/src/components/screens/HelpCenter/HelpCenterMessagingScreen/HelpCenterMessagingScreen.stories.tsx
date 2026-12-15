import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { HelpCenterMessagingScreen } from '.';

export default {
  title: 'Screens/HelpCenter/HelpCenterMessagingScreen',
  component: HelpCenterMessagingScreen,
} as ComponentMeta<typeof HelpCenterMessagingScreen>;

const Template: ComponentStory<typeof HelpCenterMessagingScreen> = (args) => (
  <HelpCenterMessagingScreen {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
