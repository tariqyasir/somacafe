import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { PostDetailQuotes } from '.';

export default {
  title: 'Screens/PostDetailQuotes',
  component: PostDetailQuotes,
} as ComponentMeta<typeof PostDetailQuotes>;

const Template: ComponentStory<typeof PostDetailQuotes> = (args) => (
  <PostDetailQuotes {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
