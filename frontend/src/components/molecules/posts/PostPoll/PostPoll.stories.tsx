import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { PostPoll } from '.';

export default {
  title: 'Molecules/Posts/PostPoll',
  component: PostPoll,
} as ComponentMeta<typeof PostPoll>;

const Template: ComponentStory<typeof PostPoll> = (args) => (
  <PostPoll {...args} />
);

export const Basic = Template.bind({});

Basic.args = {
  isExpired: false,
  isVoted: false,
  expireAt: '2022-04-30T17:08:00.000Z',
  options: [
    { id: 21, option: 'yes', votes: 0 },
    { id: 22, option: 'no', votes: 20 },
  ],
};
