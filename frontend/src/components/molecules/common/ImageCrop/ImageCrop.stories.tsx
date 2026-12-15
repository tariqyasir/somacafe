import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { ImageCrop } from '.';

export default {
  title: 'Molecules/Common/ImageCrop',
  component: ImageCrop,
} as ComponentMeta<typeof ImageCrop>;

const Template: ComponentStory<typeof ImageCrop> = (args) => (
  <ImageCrop {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
