import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { Dropzone } from '.';

export default {
  title: 'Molecules/Common/Dropzone',
  component: Dropzone,
} as ComponentMeta<typeof Dropzone>;

const Template: ComponentStory<typeof Dropzone> = (args) => (
  <Dropzone {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
