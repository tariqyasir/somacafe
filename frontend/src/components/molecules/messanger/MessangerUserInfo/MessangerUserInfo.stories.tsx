import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { MessangerUserInfo } from '.';

export default {
  title: 'Molecules/Messanger/MessangerUserInfo',
  component: MessangerUserInfo,
} as ComponentMeta<typeof MessangerUserInfo>;

const Template: ComponentStory<typeof MessangerUserInfo> = (args) => (
  <MessangerUserInfo {...args} />
);

export const Basic = Template.bind({});

Basic.args = {
  name: 'Avery Maple',
  nickname: 'Avalon',
  followers: 1000,
  following: 1,
};
