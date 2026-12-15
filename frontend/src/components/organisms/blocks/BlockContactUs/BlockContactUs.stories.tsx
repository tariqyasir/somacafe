import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { BlockContactUs } from '.';

export default {
  title: 'Organisms/Blocks/BlockContactUs',
  component: BlockContactUs,
} as ComponentMeta<typeof BlockContactUs>;

const Template: ComponentStory<typeof BlockContactUs> = (args) => (
  <BlockContactUs {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
