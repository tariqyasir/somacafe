import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { PostActions } from '.';

export default {
  title: 'Molecules/Actions/PostActions',
  component: PostActions,
} as ComponentMeta<typeof PostActions>;

const Template: ComponentStory<typeof PostActions> = (args) => (
  <PostActions {...args} />
);

export const Basic = Template.bind({});

Basic.args = {
  children: 'PostActions',
};
