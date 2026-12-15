import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { WhoToFollow } from '.';

export default {
  title: 'Organisms/Blocks/WhoToFollow',
  component: WhoToFollow,
} as ComponentMeta<typeof WhoToFollow>;

const Template: ComponentStory<typeof WhoToFollow> = (args) => (
  <WhoToFollow {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
