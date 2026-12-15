import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { SettingsBannerUpdate } from '.';

export default {
  title: 'Molecules/Settings/SettingsBannerUpdate',
  component: SettingsBannerUpdate,
} as ComponentMeta<typeof SettingsBannerUpdate>;

const Template: ComponentStory<typeof SettingsBannerUpdate> = (args) => (
  <SettingsBannerUpdate {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
