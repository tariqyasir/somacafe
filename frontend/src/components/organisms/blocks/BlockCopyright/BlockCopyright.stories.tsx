import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { BlockCopyright } from '.';

export default {
  title: 'Organisms/Blocks/BlockCopyright',
  component: BlockCopyright,
} as ComponentMeta<typeof BlockCopyright>;

const Template: ComponentStory<typeof BlockCopyright> = (args) => (
  <BlockCopyright {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
