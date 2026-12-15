import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import DataPosts from '@/mockup/posts.json';

import { BlockUser } from '.';

export default {
  title: 'Molecules/Blocks/BlockUser',
  component: BlockUser,
} as ComponentMeta<typeof BlockUser>;

const Template: ComponentStory<typeof BlockUser> = (args) => (
  <BlockUser {...args} />
);

export const Basic = Template.bind({});

Basic.args = {
  id: DataPosts[0]?.id,
  image: DataPosts[0]?.user.ava_src,
  name: DataPosts[0]?.user.username,
};
