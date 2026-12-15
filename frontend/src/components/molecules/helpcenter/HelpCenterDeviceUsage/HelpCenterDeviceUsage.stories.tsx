import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { HelpCenterDeviceUsage } from '.';

export default {
  title: 'Molecules/Helpcenter/HelpCenterDeviceUsage',
  component: HelpCenterDeviceUsage,
} as ComponentMeta<typeof HelpCenterDeviceUsage>;

const Template: ComponentStory<typeof HelpCenterDeviceUsage> = (args) => (
  <HelpCenterDeviceUsage {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
