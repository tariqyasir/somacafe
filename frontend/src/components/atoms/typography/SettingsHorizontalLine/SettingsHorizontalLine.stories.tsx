import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { SettingsHorizontalLine } from '.';

export default {
  title: 'Atoms/Typography/SettingsHorizontalLine',
  component: SettingsHorizontalLine,
} as ComponentMeta<typeof SettingsHorizontalLine>;

const Template: ComponentStory<typeof SettingsHorizontalLine> = (args) => (
  <SettingsHorizontalLine {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
