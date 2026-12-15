import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { LiveChatMsg } from '.';

export default {
  title: 'Organisms/livechat/LiveChatMsg',
  component: LiveChatMsg,
} as ComponentMeta<typeof LiveChatMsg>;

const Template: ComponentStory<typeof LiveChatMsg> = (args) => (
  <LiveChatMsg {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
