import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { BlockPricing } from '.';

export default {
  title: 'Organisms/Blocks/BlockPricing',
  component: BlockPricing,
} as ComponentMeta<typeof BlockPricing>;

const Template: ComponentStory<typeof BlockPricing> = (args) => (
  <BlockPricing {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
