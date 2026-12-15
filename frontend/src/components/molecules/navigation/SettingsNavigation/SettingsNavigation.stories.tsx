import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { SettingsNavigation } from '.';

export default {
  title: 'Molecules/Navigation/SettingsNavigation',
  component: SettingsNavigation,
} as ComponentMeta<typeof SettingsNavigation>;

const Template: ComponentStory<typeof SettingsNavigation> = (args) => (
  <SettingsNavigation {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
