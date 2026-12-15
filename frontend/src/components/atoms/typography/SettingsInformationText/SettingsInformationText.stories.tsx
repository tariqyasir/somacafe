import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { SettingsInformationText } from '.';

export default {
  title: 'Atoms/Typography/SettingsInformationText',
  component: SettingsInformationText,
} as ComponentMeta<typeof SettingsInformationText>;

const Template: ComponentStory<typeof SettingsInformationText> = (args) => (
  <SettingsInformationText {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
