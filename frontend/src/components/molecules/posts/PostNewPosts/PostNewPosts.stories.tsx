import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { PostNewPosts } from '.';

export default {
  title: 'Molecules/Posts/PostNewPosts',
  component: PostNewPosts,
} as ComponentMeta<typeof PostNewPosts>;

const Template: ComponentStory<typeof PostNewPosts> = (args) => (
  <PostNewPosts {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
