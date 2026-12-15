import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { NewsBlock } from '.';

export default {
  title: 'Organisms/Blocks/NewsBlock',
  component: NewsBlock,
} as ComponentMeta<typeof NewsBlock>;

const Template: ComponentStory<typeof NewsBlock> = (args) => (
  <NewsBlock {...args} />
);

export const Basic = Template.bind({});

Basic.args = {
  children: 'NewsBlock',
};
