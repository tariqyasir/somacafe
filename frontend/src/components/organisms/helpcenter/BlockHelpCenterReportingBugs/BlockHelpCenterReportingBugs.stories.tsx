import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { BlockHelpCenterReportingBugs } from '.';

export default {
  title: 'Organisms/Helpcenter/BlockHelpCenterReportingBugs',
  component: BlockHelpCenterReportingBugs,
} as ComponentMeta<typeof BlockHelpCenterReportingBugs>;

const Template: ComponentStory<typeof BlockHelpCenterReportingBugs> = (
  args
) => <BlockHelpCenterReportingBugs {...args} />;

export const Basic = Template.bind({});

Basic.args = {};
