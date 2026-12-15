import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { PostModalVideo } from '.';

export default {
  title: 'Molecules/Posts/PostModalVideo',
  component: PostModalVideo,
} as ComponentMeta<typeof PostModalVideo>;

const Template: ComponentStory<typeof PostModalVideo> = (args) => (
  <PostModalVideo {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
