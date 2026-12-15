import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { LoginTextBlock } from '.';

export default {
  title: 'Molecules/Blocks/LoginTextBlock',
  component: LoginTextBlock,
} as ComponentMeta<typeof LoginTextBlock>;

const Template: ComponentStory<typeof LoginTextBlock> = (args) => (
  <LoginTextBlock {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
