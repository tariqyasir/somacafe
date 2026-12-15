import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { LoginImageBlock } from '.';

export default {
  title: 'Molecules/Blocks/LoginImageBlock',
  component: LoginImageBlock,
} as ComponentMeta<typeof LoginImageBlock>;

const Template: ComponentStory<typeof LoginImageBlock> = (args) => (
  <LoginImageBlock {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
