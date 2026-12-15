import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { QuotedPost } from '.';

export default {
  title: 'Molecules/Posts/QuotedPost',
  component: QuotedPost,
} as ComponentMeta<typeof QuotedPost>;

const Template: ComponentStory<typeof QuotedPost> = (args) => (
  <QuotedPost {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
