import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { HelpCenterInviteFriendsScreen } from '.';

export default {
  title: 'Screens/HelpCenter/HelpCenterInviteFriendsScreen',
  component: HelpCenterInviteFriendsScreen,
} as ComponentMeta<typeof HelpCenterInviteFriendsScreen>;

const Template: ComponentStory<typeof HelpCenterInviteFriendsScreen> = (
  args
) => <HelpCenterInviteFriendsScreen {...args} />;

export const Basic = Template.bind({});

Basic.args = {};
