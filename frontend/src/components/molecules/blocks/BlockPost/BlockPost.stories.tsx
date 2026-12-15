import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import DataPosts from '@/mockup/posts.json';

import { BlockPost } from './BlockPost';

export default {
  title: 'Molecules/Blocks/BlockPost',
  component: BlockPost,
} as ComponentMeta<typeof BlockPost>;

const Template: ComponentStory<typeof BlockPost> = (args) => (
  <BlockPost {...args} />
);

export const Basic = Template.bind({});

const data = DataPosts[0];
Basic.args = {
  data,
};
