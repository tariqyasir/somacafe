import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { WelcomeBlock } from '.';

export default {
  title: 'Molecules/Streaming/WelcomeBlock',
  component: WelcomeBlock,
} as ComponentMeta<typeof WelcomeBlock>;

const Template: ComponentStory<typeof WelcomeBlock> = (args) => (
  <WelcomeBlock {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
