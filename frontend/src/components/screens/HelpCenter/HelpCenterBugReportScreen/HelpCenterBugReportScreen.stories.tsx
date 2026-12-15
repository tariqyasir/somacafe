import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { HelpCenterBugReportScreen } from '.';

export default {
  title: 'Screens/HelpCenter/HelpCenterBugReportScreen',
  component: HelpCenterBugReportScreen,
} as ComponentMeta<typeof HelpCenterBugReportScreen>;

const Template: ComponentStory<typeof HelpCenterBugReportScreen> = (args) => (
  <HelpCenterBugReportScreen {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
