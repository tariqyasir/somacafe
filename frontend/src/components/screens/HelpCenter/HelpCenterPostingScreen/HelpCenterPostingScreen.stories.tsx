import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { HelpCenterPostingScreen } from '.';

export default {
  title: 'Screens/HelpCenter/HelpCenterPostingScreen',
  component: HelpCenterPostingScreen,
} as ComponentMeta<typeof HelpCenterPostingScreen>;

const Template: ComponentStory<typeof HelpCenterPostingScreen> = (args) => (
  <HelpCenterPostingScreen {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
