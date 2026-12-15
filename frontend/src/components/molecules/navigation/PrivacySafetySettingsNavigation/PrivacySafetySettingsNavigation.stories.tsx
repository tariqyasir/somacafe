import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { PrivacySafetySettingsNavigation } from '.';

export default {
  title: 'Molecules/Navigation/PrivacySafetySettingsNavigation',
  component: PrivacySafetySettingsNavigation,
} as ComponentMeta<typeof PrivacySafetySettingsNavigation>;

const Template: ComponentStory<typeof PrivacySafetySettingsNavigation> = (
  args
) => <PrivacySafetySettingsNavigation {...args} />;

export const Basic = Template.bind({});

Basic.args = {};
