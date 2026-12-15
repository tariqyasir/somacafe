import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { BlockInviteFriends } from '.';

export default {
  title: 'Organisms/Blocks/BlockInviteFriends',
  component: BlockInviteFriends,
} as ComponentMeta<typeof BlockInviteFriends>;

const Template: ComponentStory<typeof BlockInviteFriends> = (args) => (
  <BlockInviteFriends {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
