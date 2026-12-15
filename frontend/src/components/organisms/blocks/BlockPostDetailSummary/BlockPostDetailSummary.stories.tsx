import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import data from '@/mockup/users.json';

import { BlockPostDetailSummary } from '.';

export default {
  title: 'Organisms/Blocks/BlockPostDetailSummary',
  component: BlockPostDetailSummary,
} as ComponentMeta<typeof BlockPostDetailSummary>;

const Template: ComponentStory<typeof BlockPostDetailSummary> = (args) => (
  <BlockPostDetailSummary {...args} />
);

export const Basic = Template.bind({});

Basic.args = {
  data,
  countLikes: '10',
  countQuotes: '10',
  countReposts: '10',
};
