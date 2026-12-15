import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { BugReportScreen } from '.';

export default {
  title: 'Screens/Settings/BugReportScreen',
  component: BugReportScreen,
} as ComponentMeta<typeof BugReportScreen>;

const Template: ComponentStory<typeof BugReportScreen> = (args) => (
  <BugReportScreen {...args} />
);

export const Basic = Template.bind({});

Basic.args = {
  children: 'BugReportScreen',
};
