import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { PostDetail } from '.';

export default {
  title: 'Screens/PostDetail',
  component: PostDetail,
} as ComponentMeta<typeof PostDetail>;

const Template: ComponentStory<typeof PostDetail> = (args) => (
  <PostDetail {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
