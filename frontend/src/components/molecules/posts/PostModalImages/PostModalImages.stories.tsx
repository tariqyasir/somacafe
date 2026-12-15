import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { PostModalImages } from '.';

export default {
  title: 'Molecules/Posts/PostModalImages',
  component: PostModalImages,
} as ComponentMeta<typeof PostModalImages>;

const Template: ComponentStory<typeof PostModalImages> = (args) => (
  <PostModalImages {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
