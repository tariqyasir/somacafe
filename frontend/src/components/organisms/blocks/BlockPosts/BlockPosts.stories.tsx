import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { BlockPosts } from '.';

export default {
  title: 'Organisms/Blocks/BlockPosts',
  component: BlockPosts,
} as ComponentMeta<typeof BlockPosts>;

const Template: ComponentStory<typeof BlockPosts> = (args) => (
  <BlockPosts {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
