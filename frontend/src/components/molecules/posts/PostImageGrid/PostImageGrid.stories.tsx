import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { PostImageGrid } from '.';

export default {
  title: 'Molecules/Posts/PostImageGrid',
  component: PostImageGrid,
} as ComponentMeta<typeof PostImageGrid>;

const Template: ComponentStory<typeof PostImageGrid> = (args) => (
  <PostImageGrid {...args} />
);

export const Basic = Template.bind({});

Basic.args = {
  images: [
    {
      type: 'image',
      src: '/assets/images/background-placeholder.jpg',
    },
    {
      type: 'image',
      src: '/assets/images/background-placeholder.jpg',
    },
    {
      type: 'image',
      src: '/assets/images/background-placeholder.jpg',
    },
    {
      type: 'image',
      src: '/assets/images/background-placeholder.jpg',
    },
    {
      type: 'image',
      src: '/assets/images/background-placeholder.jpg',
    },
  ],
};
