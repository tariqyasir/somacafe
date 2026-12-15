import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { MessangerSelectMessage } from '.';

export default {
  title: 'Molecules/Messanger/MessangerSelectMessage',
  component: MessangerSelectMessage,
} as ComponentMeta<typeof MessangerSelectMessage>;

const Template: ComponentStory<typeof MessangerSelectMessage> = (args) => (
  <MessangerSelectMessage {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
