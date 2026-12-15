import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { LiveChatForm } from '.';

export default {
  title: 'Organisms/livechat/LiveChatForm',
  component: LiveChatForm,
} as ComponentMeta<typeof LiveChatForm>;

const Template: ComponentStory<typeof LiveChatForm> = (args) => (
  <LiveChatForm {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
