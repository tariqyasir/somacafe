import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { SettingsProfileAvatarUpdate } from '.';

export default {
  title: 'Molecules/Settings/SettingsProfileAvatarUpdate',
  component: SettingsProfileAvatarUpdate,
} as ComponentMeta<typeof SettingsProfileAvatarUpdate>;

const Template: ComponentStory<typeof SettingsProfileAvatarUpdate> = (args) => (
  <SettingsProfileAvatarUpdate {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
