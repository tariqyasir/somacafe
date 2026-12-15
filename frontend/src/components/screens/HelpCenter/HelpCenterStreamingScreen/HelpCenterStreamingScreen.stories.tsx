import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { HelpCenterStreamingScreen } from '.';

export default {
  title: 'Screens/HelpCenter/HelpCenterStreamingScreen',
  component: HelpCenterStreamingScreen,
} as ComponentMeta<typeof HelpCenterStreamingScreen>;

const Template: ComponentStory<typeof HelpCenterStreamingScreen> = (args) => (
  <HelpCenterStreamingScreen {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
