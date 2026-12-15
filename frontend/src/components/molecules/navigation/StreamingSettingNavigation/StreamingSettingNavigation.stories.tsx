import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { StreamingSettingNavigation } from '.';

export default {
  title: 'Molecules/Navigation/StreamingSettingNavigation',
  component: StreamingSettingNavigation,
} as ComponentMeta<typeof StreamingSettingNavigation>;

const Template: ComponentStory<typeof StreamingSettingNavigation> = (args) => (
  <StreamingSettingNavigation {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
