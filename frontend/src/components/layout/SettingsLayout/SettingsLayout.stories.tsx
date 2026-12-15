import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { SettingsLayout } from '.';

export default {
  title: 'Layout/SettingsLayout',
  component: SettingsLayout,
} as ComponentMeta<typeof SettingsLayout>;

const Template: ComponentStory<typeof SettingsLayout> = (args) => (
  <SettingsLayout {...args} />
);

export const Basic = Template.bind({});

Basic.args = {
  children: 'SettingsLayout',
};
