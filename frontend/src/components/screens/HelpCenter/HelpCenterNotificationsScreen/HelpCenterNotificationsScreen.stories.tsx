import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { HelpCenterNotificationsScreen } from '.';

export default {
  title: 'Screens/HelpCenter/HelpCenterNotificationsScreen',
  component: HelpCenterNotificationsScreen,
} as ComponentMeta<typeof HelpCenterNotificationsScreen>;

const Template: ComponentStory<typeof HelpCenterNotificationsScreen> = (
  args
) => <HelpCenterNotificationsScreen {...args} />;

export const Basic = Template.bind({});

Basic.args = {};
