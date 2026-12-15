import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { PostModalImage } from '.';

export default {
  title: 'Molecules/Posts/PostModalImage',
  component: PostModalImage,
} as ComponentMeta<typeof PostModalImage>;

const Template: ComponentStory<typeof PostModalImage> = (args) => (
  <PostModalImage {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
