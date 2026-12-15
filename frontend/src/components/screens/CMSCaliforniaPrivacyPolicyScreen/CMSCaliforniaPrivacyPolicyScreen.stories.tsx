import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { CMSCaliforniaPrivacyPolicyScreen } from '.';

export default {
  title: 'Screens/CMSCaliforniaPrivacyPolicyScreen',
  component: CMSCaliforniaPrivacyPolicyScreen,
} as ComponentMeta<typeof CMSCaliforniaPrivacyPolicyScreen>;

const Template: ComponentStory<typeof CMSCaliforniaPrivacyPolicyScreen> = (
  args
) => <CMSCaliforniaPrivacyPolicyScreen {...args} />;

export const Basic = Template.bind({});

Basic.args = {};
