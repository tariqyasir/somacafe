import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { BlockBack } from '.';

export default {
  title: 'Organisms/Blocks/BlockBack',
  component: BlockBack,
} as ComponentMeta<typeof BlockBack>;

const Template: ComponentStory<typeof BlockBack> = (args) => (
  <BlockBack {...args} />
);

export const Basic = Template.bind({});

Basic.args = {
  children: 'BlockBack',
};
