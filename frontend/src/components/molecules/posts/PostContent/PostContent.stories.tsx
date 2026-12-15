import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { PostContent } from '.';

export default {
  title: 'Molecules/Posts/PostContent',
  component: PostContent,
} as ComponentMeta<typeof PostContent>;

const Template: ComponentStory<typeof PostContent> = (args) => (
  <PostContent {...args} />
);

export const Basic = Template.bind({});

Basic.args = {
  children: 'PostContent',
};
