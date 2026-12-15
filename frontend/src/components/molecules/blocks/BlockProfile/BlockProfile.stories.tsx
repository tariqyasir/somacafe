import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import DataPosts from '@/mockup/posts.json';

import { BlockProfile } from '.';

export default {
  title: 'Molecules/Blocks/BlockProfile',
  component: BlockProfile,
} as ComponentMeta<typeof BlockProfile>;

const Template: ComponentStory<typeof BlockProfile> = (args) => (
  <BlockProfile {...args} />
);

export const Basic = Template.bind({});

Basic.args = {
  image: DataPosts[0]?.user.ava_src,
  name: DataPosts[0]?.user.username,
};
