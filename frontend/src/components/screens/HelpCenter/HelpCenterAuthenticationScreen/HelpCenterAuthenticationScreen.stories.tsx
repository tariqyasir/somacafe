import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { HelpCenterAuthenticationScreen } from '.';

export default {
  title: 'Screens/HelpCenter/HelpCenterAuthenticationScreen',
  component: HelpCenterAuthenticationScreen,
} as ComponentMeta<typeof HelpCenterAuthenticationScreen>;

const Template: ComponentStory<typeof HelpCenterAuthenticationScreen> = (
  args
) => <HelpCenterAuthenticationScreen {...args} />;

export const Basic = Template.bind({});

Basic.args = {};
