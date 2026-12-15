import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { MessangerMessage } from '.';

export default {
  title: 'Molecules/Messanger/MessangerMessage',
  component: MessangerMessage,
} as ComponentMeta<typeof MessangerMessage>;

const Template: ComponentStory<typeof MessangerMessage> = (args) => (
  <MessangerMessage {...args} />
);

export const Basic = Template.bind({});

Basic.args = {
  message: 'Hello :)',
};
