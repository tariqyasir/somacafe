import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { BlockNewsContent } from '.';

export default {
  title: 'Molecules/Blocks/BlockNewsContent',
  component: BlockNewsContent,
} as ComponentMeta<typeof BlockNewsContent>;

const Template: ComponentStory<typeof BlockNewsContent> = (args) => (
  <BlockNewsContent {...args} />
);

export const Basic = Template.bind({});

Basic.args = {
  children: 'BlockNewsContent',
};
