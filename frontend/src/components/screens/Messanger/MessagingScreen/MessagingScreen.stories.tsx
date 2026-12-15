import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { MessagingScreen } from '.';

export default {
  title: 'Screens/MessagingScreen',
  component: MessagingScreen,
} as ComponentMeta<typeof MessagingScreen>;

const Template: ComponentStory<typeof MessagingScreen> = (args) => (
  <MessagingScreen {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
