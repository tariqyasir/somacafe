import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { MemberTipSetupScreen } from '.';

export default {
  title: 'Screens/Settings/MemberTipSetupScreen',
  component: MemberTipSetupScreen,
} as ComponentMeta<typeof MemberTipSetupScreen>;

const Template: ComponentStory<typeof MemberTipSetupScreen> = () => (
  <MemberTipSetupScreen />
);

export const Basic = Template.bind({});

Basic.args = {};
