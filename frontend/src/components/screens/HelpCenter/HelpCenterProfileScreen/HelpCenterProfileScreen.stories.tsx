import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { HelpCenterProfileScreen } from '.';

export default {
  title: 'Screens/HelpCenter/HelpCenterProfileScreen',
  component: HelpCenterProfileScreen,
} as ComponentMeta<typeof HelpCenterProfileScreen>;

const Template: ComponentStory<typeof HelpCenterProfileScreen> = (args) => (
  <HelpCenterProfileScreen {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
