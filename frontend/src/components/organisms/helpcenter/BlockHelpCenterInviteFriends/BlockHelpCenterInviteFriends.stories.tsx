import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { BlockHelpCenterInviteFriends } from '.';

export default {
  title: 'Organisms/Helpcenter/BlockHelpCenterInviteFriends',
  component: BlockHelpCenterInviteFriends,
} as ComponentMeta<typeof BlockHelpCenterInviteFriends>;

const Template: ComponentStory<typeof BlockHelpCenterInviteFriends> = (
  args
) => <BlockHelpCenterInviteFriends {...args} />;

export const Basic = Template.bind({});

Basic.args = {};
