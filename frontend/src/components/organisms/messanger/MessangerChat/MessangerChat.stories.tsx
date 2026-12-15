import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import data from '@/mockup/messages.json';

import { MessangerChat } from '.';

export default {
  title: 'Organisms/Messanger/MessangerChat',
  component: MessangerChat,
} as ComponentMeta<typeof MessangerChat>;

const Template: ComponentStory<typeof MessangerChat> = (args) => (
  <MessangerChat {...args} />
);

export const Basic = Template.bind({});

Basic.args = {
  data,
};
