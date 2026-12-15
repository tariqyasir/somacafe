import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { NewsImage } from '.';

export default {
  title: 'Atoms/Common/NewsImage',
  component: NewsImage,
} as ComponentMeta<typeof NewsImage>;

const Template: ComponentStory<typeof NewsImage> = (args) => (
  <NewsImage {...args} />
);

export const Basic = Template.bind({});

Basic.args = {
  children: 'NewsImage',
};
