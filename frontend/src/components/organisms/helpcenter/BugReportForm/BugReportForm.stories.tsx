import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { BugReportForm } from '.';

export default {
  title: 'Organisms/Helpcenter/BugReportForm',
  component: BugReportForm,
} as ComponentMeta<typeof BugReportForm>;

const Template: ComponentStory<typeof BugReportForm> = (args) => (
  <BugReportForm {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
