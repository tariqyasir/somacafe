import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { BlockAboutUs } from '.';

export default {
  title: 'Organisms/Blocks/BlockAboutUs',
  component: BlockAboutUs,
} as ComponentMeta<typeof BlockAboutUs>;

const Template: ComponentStory<typeof BlockAboutUs> = (args) => (
  <BlockAboutUs {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
