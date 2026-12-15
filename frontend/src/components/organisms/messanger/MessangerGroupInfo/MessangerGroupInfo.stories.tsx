import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { MessangerGroupInfo } from '.';

export default {
  title: 'Organisms/Messanger/MessangerGroupInfo',
  component: MessangerGroupInfo,
} as ComponentMeta<typeof MessangerGroupInfo>;

const Template: ComponentStory<typeof MessangerGroupInfo> = (args) => (
  <MessangerGroupInfo {...args} />
);

export const Basic = Template.bind({});

Basic.args = {
  children: 'MessangerGroupInfo',
};
