import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { PostURLPreview } from '.';

export default {
  title: 'Molecules/Posts/PostURLPreview',
  component: PostURLPreview,
} as ComponentMeta<typeof PostURLPreview>;

const Template: ComponentStory<typeof PostURLPreview> = (args) => (
  <PostURLPreview {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
